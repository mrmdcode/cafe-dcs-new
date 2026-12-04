<?php

namespace App\Support;

use Illuminate\Validation\ValidationException;

/**
 * Invoice (receipt) layout: an ordered list of blocks the cafe owner arranges
 * in the invoice designer. This class is the single source of truth for which
 * blocks and settings exist, their defaults, and how untrusted input from the
 * designer is cleaned before it is stored.
 *
 * Every setting has a kind:
 *   ['enum', default, [options]]   one of the options
 *   ['int',  default, min, max]    clamped integer
 *   ['bool', default]
 *   ['text', default, maxLength]   plain text (escaped when rendered)
 *   ['set',  default, [options]]   ordered subset of the options
 */
class InvoiceLayout
{
    public const MAX_BLOCKS = 40;

    /** Settings every block has. */
    private const COMMON = [
        'width'  => ['enum', 'full', ['full', 'half']],
        'align'  => ['enum', 'center', ['right', 'center', 'left']],
        'hidden' => ['bool', false],
        'margin' => ['int', 4, 0, 40],      // space below the block, px
    ];

    /** Block types and their own settings. */
    private const BLOCKS = [
        'logo' => [
            'size' => ['int', 64, 24, 200],
        ],
        'company_name' => [
            'font_size' => ['int', 18, 8, 40],
            'bold'      => ['bool', true],
        ],
        'company_info' => [
            'fields'    => ['set', ['address', 'phone'], ['address', 'phone', 'instagram', 'website']],
            'font_size' => ['int', 11, 8, 24],
        ],
        'title' => [
            'content'   => ['text', 'فاکتور مشتری', 60],
            'font_size' => ['int', 14, 8, 40],
            'bold'      => ['bool', true],
        ],
        'order_number' => [
            'label'     => ['text', 'شماره سفارش', 40],
            'font_size' => ['int', 22, 10, 60],
            'boxed'     => ['bool', true],
        ],
        'order_meta' => [
            'fields'    => ['set', ['table', 'customer'], ['table', 'customer', 'customer_phone', 'order_recipient']],
            'font_size' => ['int', 12, 8, 24],
        ],
        'datetime' => [
            'fields'    => ['set', ['created', 'printed'], ['created', 'printed']],
            'font_size' => ['int', 11, 8, 24],
        ],
        'items' => [
            'columns'    => ['set', ['index', 'qty', 'price', 'total'], ['index', 'qty', 'price', 'total']],
            'show_notes' => ['bool', true],
            'borders'    => ['bool', true],
            'font_size'  => ['int', 12, 8, 24],
        ],
        'totals' => [
            'fields'    => ['set', ['subtotal', 'discount', 'tax', 'total'], ['subtotal', 'discount', 'tax', 'total']],
            'font_size' => ['int', 12, 8, 24],
        ],
        'text' => [
            'content'   => ['text', 'با تشکر از خرید شما', 300],
            'font_size' => ['int', 11, 8, 40],
            'bold'      => ['bool', false],
        ],
        'qr' => [
            'source'  => ['enum', 'menu', ['menu', 'custom']],
            'url'     => ['text', '', 300],
            'size'    => ['int', 96, 48, 220],
            'caption' => ['text', 'منوی آنلاین', 60],
        ],
        'divider' => [
            'style' => ['enum', 'dashed', ['dashed', 'solid', 'dotted', 'double']],
        ],
        'spacer' => [
            'height' => ['int', 12, 4, 120],
        ],
    ];

    /** Page-level settings. */
    private const PAGE = [
        'paper_width' => ['enum', 80, [58, 80]],
        'font_family' => ['enum', 'Tahoma', ['Tahoma', 'Vazirmatn', 'Arial']],
        'padding'     => ['int', 6, 0, 30],
    ];

    /** The current fixed receipt, expressed as blocks. Used until a cafe saves its own. */
    public static function default(): array
    {
        $blocks = [
            ['type' => 'logo', 'hidden' => true],
            ['type' => 'company_name'],
            ['type' => 'title'],
            ['type' => 'order_number', 'font_size' => 14, 'boxed' => false],
            ['type' => 'order_meta'],
            ['type' => 'datetime'],
            ['type' => 'divider'],
            ['type' => 'items'],
            ['type' => 'divider'],
            ['type' => 'totals'],
            ['type' => 'divider'],
            ['type' => 'text'],
        ];

        foreach ($blocks as $i => &$block) {
            $block['id'] = 'b' . ($i + 1);
        }

        return self::normalize(['blocks' => $blocks]);
    }

    /** Definitions for the designer UI (types, settings, options, defaults). */
    public static function schema(): array
    {
        return ['page' => self::PAGE, 'common' => self::COMMON, 'blocks' => self::BLOCKS, 'max_blocks' => self::MAX_BLOCKS];
    }

    /**
     * Clean a layout coming from the designer. Unknown block types or a
     * malformed structure are rejected; unknown settings are dropped and
     * values are coerced into their allowed range.
     *
     * @throws ValidationException
     */
    public static function normalize(mixed $input): array
    {
        if (! is_array($input) || ! isset($input['blocks']) || ! is_array($input['blocks'])) {
            throw ValidationException::withMessages(['layout' => 'ساختار قالب فاکتور معتبر نیست.']);
        }
        if (count($input['blocks']) > self::MAX_BLOCKS) {
            throw ValidationException::withMessages(['layout' => 'حداکثر ' . self::MAX_BLOCKS . ' بلوک مجاز است.']);
        }

        $layout = self::clean(self::PAGE, $input);
        $layout['blocks'] = [];
        $seenIds = [];

        foreach (array_values($input['blocks']) as $i => $block) {
            $type = is_array($block) ? ($block['type'] ?? null) : null;
            if (! is_string($type) || ! isset(self::BLOCKS[$type])) {
                throw ValidationException::withMessages(["layout.blocks.$i" => 'نوع بلوک نامعتبر است.']);
            }

            $id = is_string($block['id'] ?? null) && preg_match('/^[A-Za-z0-9_-]{1,40}$/', $block['id'])
                ? $block['id'] : 'b' . ($i + 1);
            while (isset($seenIds[$id])) {
                $id .= '_' . $i;
            }
            $seenIds[$id] = true;

            $layout['blocks'][] = ['id' => $id, 'type' => $type]
                + self::clean(self::COMMON, $block)
                + self::clean(self::BLOCKS[$type], $block);
        }

        return $layout;
    }

    private static function clean(array $definitions, array $values): array
    {
        $out = [];
        foreach ($definitions as $key => $def) {
            $out[$key] = self::cleanValue($def, $values[$key] ?? null);
        }
        return $out;
    }

    private static function cleanValue(array $def, mixed $value): mixed
    {
        [$kind, $default] = $def;

        switch ($kind) {
            case 'enum':
                foreach ($def[2] as $option) {
                    if ($value !== null && (string) $value === (string) $option) {
                        return $option;
                    }
                }
                return $default;

            case 'int':
                if (! is_numeric($value)) {
                    return $default;
                }
                return max($def[2], min($def[3], (int) round((float) $value)));

            case 'bool':
                if (is_bool($value)) {
                    return $value;
                }
                $bool = filter_var($value, FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE);
                return $bool ?? $default;

            case 'text':
                if (! is_string($value) && ! is_numeric($value)) {
                    return $default;
                }
                $text = trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', (string) $value) ?? '');
                return mb_substr($text, 0, $def[2]);

            case 'set':
                if (! is_array($value)) {
                    return $default;
                }
                return array_values(array_unique(array_filter($value, fn ($v) => is_string($v) && in_array($v, $def[2], true))));
        }

        return $default;
    }
}
