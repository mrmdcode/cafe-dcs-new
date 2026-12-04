<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Company;
use Illuminate\Http\Request;

class APIServiceMenuController extends Controller
{
    /**
     * Company fields that are internal (owner contact, billing, purchased plans)
     * and must not be exposed by this public, unauthenticated API.
     * To expose a field again, remove it from this list.
     */
    private const HIDDEN_COMPANY_FIELDS = [
        'name_boss',
        'phone_boss',
        'phone_representative',
        'fee_received',
        'plan_order_taker',
        'plan_time_report',
        'plan_online_order',
        'plan_printer_control',
        'plan_preparation_notification',
        'deleted_at',
    ];

    public function ln($company)
    {
        $company = Company::where('username', $company)->with(['template_data','work_shifts'])->firstOrFail()
            ->makeHidden(self::HIDDEN_COMPANY_FIELDS);
        if ($company->active){
            if ($company->plan_menu){
                return response()->json(compact('company'));
            }
            else{
                return response()->json(['error'=>"dont have menu service"],402);
            }
        }
        else{
            return response()->json(['error'=>"company not active"],404);
        }
    }
    public function menus($company)
    {
        $company = Company::where('username', $company)->with(['template_data','work_shifts'])->firstOrFail()
            ->makeHidden(self::HIDDEN_COMPANY_FIELDS);
        $menus = $company->Menu()->where('show_customer',1)->with(['MenuItem'=>function ($item) {
            $item->where('show_customer',1);
        }])->get();
        if ($company->active){
            if ($company->plan_menu){
                return response()->json(compact('menus','company'));
            }
            else{
                return response()->json(['error'=>"dont have menu service"],402);
            }
        }
        else{
            return response()->json(['error'=>"company not active"],404);
        }
    }
}
