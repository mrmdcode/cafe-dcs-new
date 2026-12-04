<?php

namespace App\Support;

use App\Models\Company;

/**
 * Absolute URLs the invoice needs (logo, online-menu link for the QR code).
 * Absolute because the receipt HTML is rendered by the print service (QZ Tray),
 * outside the page.
 */
class InvoiceAssets
{
    public static function forCompany(?Company $company): array
    {
        if (! $company) {
            return ['logo_url' => null, 'menu_url' => null];
        }

        $menuTemplate = config('app.menu_url');

        return [
            'logo_url' => $company->image ? asset('storage/' . ltrim($company->image, '/')) : null,
            'menu_url' => $menuTemplate ? str_replace('{username}', rawurlencode($company->username), $menuTemplate) : null,
        ];
    }
}
