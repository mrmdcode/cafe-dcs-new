<?php

namespace App\Models;

use App\Support\InvoiceLayout as LayoutDefinition;
use Illuminate\Database\Eloquent\Model;

class InvoiceLayout extends Model
{
    public const TYPE_CUSTOMER = 'customer';

    protected $fillable = ['company_id', 'type', 'layout'];

    protected $casts = [
        'layout' => 'array',
    ];

    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    /**
     * The layout a company prints with: its saved one, or the default.
     * Stored layouts are normalized again so older saves pick up new defaults.
     */
    public static function forCompany(int $companyId, string $type = self::TYPE_CUSTOMER): array
    {
        $saved = static::where('company_id', $companyId)->where('type', $type)->value('layout');

        if (is_string($saved)) {
            $saved = json_decode($saved, true);
        }

        if (is_array($saved)) {
            try {
                return LayoutDefinition::normalize($saved);
            } catch (\Throwable) {
                // fall through to the default if something invalid was stored
            }
        }

        return LayoutDefinition::default();
    }
}
