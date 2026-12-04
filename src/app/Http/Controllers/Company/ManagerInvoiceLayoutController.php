<?php

namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use App\Models\InvoiceLayout;
use App\Support\InvoiceAssets;
use App\Support\InvoiceLayout as LayoutDefinition;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Invoice designer in the cafe manager panel.
 */
class ManagerInvoiceLayoutController extends Controller
{
    public function index()
    {
        $company = auth()->user()->company;

        return view('dashboard.company.manager.invoice_layout', [
            'company' => $company,
            'layout'  => InvoiceLayout::forCompany($company->id),
            'default' => LayoutDefinition::default(),
            'schema'  => LayoutDefinition::schema(),
            'assets'  => InvoiceAssets::forCompany($company),
            // only what the preview shows
            'preview' => $company->only(['name', 'address', 'phone', 'sm_instagram', 'sm_website']),
        ]);
    }

    public function save(Request $request): JsonResponse
    {
        $request->validate(['layout' => ['required', 'array']]);

        $layout = LayoutDefinition::normalize($request->input('layout'));

        InvoiceLayout::updateOrCreate(
            ['company_id' => auth()->user()->company_id, 'type' => InvoiceLayout::TYPE_CUSTOMER],
            ['layout' => $layout]
        );

        return response()->json(['message' => 'قالب فاکتور ذخیره شد.', 'layout' => $layout]);
    }

    public function reset(): JsonResponse
    {
        InvoiceLayout::where('company_id', auth()->user()->company_id)
            ->where('type', InvoiceLayout::TYPE_CUSTOMER)
            ->delete();

        return response()->json(['message' => 'قالب پیش‌فرض برگردانده شد.', 'layout' => LayoutDefinition::default()]);
    }
}
