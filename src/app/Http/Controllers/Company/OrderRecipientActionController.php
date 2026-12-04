<?php

namespace App\Http\Controllers\Company;

use App\Enums\OrderStatus;
use App\Events\order_registration;
use App\Http\Controllers\Controller;
use App\Jobs\SendMessageOrderRegistarad;
use App\Models\Company;

use App\Models\Customer;
use App\Models\MenuItem;
use App\Models\Order;
use App\Models\Table;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
//use Validator;

class OrderRecipientActionController extends Controller
{
    public function dashboard()
    {
        $company = auth()->user()->company;
        $user = auth()->user();
        return view('dashboard.company.order_recipient.dashboard',compact('company','user'));
    }
    public function indexData()
    {

        $companyId = auth()->user()->company_id;
        $company = Company::find($companyId);

        // دریافت منوها و آیتم‌های منو
        $menus = $company->Menu()
            ->where('show_order_recipient', true)
            ->with(['MenuItem' => function ($query) {
                $query->where('show_order_recipient', true)->where('active', true);
            }])
            ->get();

        // دریافت جدول‌ها و سفارش‌ها با شرط ۲ ساعت پیش
        $tables = $company->Table()->with(['orders' => function ($query) {
            $query
                ->orderByDesc('created_at')
                ->where('created_at', '>', Carbon::now()->subHours(2))
                // Grouped: an ungrouped orWhere escaped both the table_id and
                // the 2-hour constraint, so old edited orders kept tables busy.
                ->whereIn('status', ['registration', 'edit']);
        }])->get();
        // تغییر orders به اولین سفارش به جای استفاده از unset
        $tables->each(function ($table) {
            $table->orders = $table->orders->first(); // در صورتی که first() را قبلاً صدا زده باشیم نیازی به unset نیست
        });
        return response(compact('tables', 'company', 'menus'));
    }
    public function store(Request $req)
    {
            $companyId = auth()->user()->company_id;
            $validatedData = $req->validate([
                'customer_phone' => ['min:10','max:12'],
                'subscription_code_value' => ['integer'],
                'customer_name' => [ 'required', 'max:255','min:3'],
                'tableSelected' => ['nullable', 'integer', Rule::exists('tables', 'id')->where('company_id', $companyId)->whereNull('deleted_at')],
            ] + $this->orderItemsRules($companyId),[
                'customer_phone.required' => "شماره تلفن الزامیست .",
                'customer_phone.min' => "شماره تلفن را درست وارد کنید.",
                'customer_phone.max' => "شماره تلفن را درست وارد کنید.",
                'customer_name.required' => " نام مشتری الزامیست .",
                'customer_name.min' => "حداقل طول نام مشتری 3 کارکتر است .",
                'customer_name.max' => "حداکثر طول نام مشتری 255 کارکتر است .",
                'tableSelected.exists' => 'میز انتخاب‌شده معتبر نیست.',
            ] + $this->orderItemsMessages());

        try {
            $company = Company::where('id', $companyId)->first();
            DB::beginTransaction();
            $customer = Customer::where('phone',$req->input('customer_phone'))->first();
            if (!$customer){
                $customer = Customer::create([
                    'name'=>$req->input('customer_name'),
                    'phone'=>$req->input('customer_phone'),
                ]);
            }
            $order = Order::create([
                'unique_key'=> Order::generateUniqueKey(),
                'table_id' => $req->input('tableSelected'),
                'company_id' => $company->id,
                'customer_id' => $customer->id,
                'order_recipient_id'=>auth()->user()->id,
            ]);
            $order->menu_item()->attach($this->pivotData($req->input('ordersItem'), $companyId));
            DB::commit();

            if ($company->plan_order_taker){
                event(new order_registration($company->username,Order::where('id',$order->id)->with(['menu_item','customer','Table','company:id,name'])->first(),$company->plan_printer_control));
            }
            if ($customer->phone && $company->plan_preparation_notification){
               dispatch(new SendMessageOrderRegistarad($company->name,$customer->phone,$company->username,$order->id.'-'.$order->unique_key));
            }
            return response(['message'=>'سفارش با موفقیت ثبت شد.'],201);
        }
        catch (\Throwable $e){
            if (DB::transactionLevel() > 0) {
                DB::rollBack();
            }
            report($e);
            return response()->json(['message' => 'ثبت سفارش با خطا مواجه شد. دوباره تلاش کنید.'], 500);
        }
    }
    public function edit($id)
    {
        $table = Table::where('id',$id)->where('company_id',auth()->user()->company_id)->firstOrFail();

        if (!$table) {
            return response()->json(['message' => 'Table not found'], 404);
        }

        // دریافت آخرین سفارش مرتبط با میز
        $order = $table->orders()
            ->whereIn('status', ['registration', 'edit'])
            ->orderByDesc('created_at')
            ->with(['customer','menu_item'])
            ->first();

        if (!$order) {
            return response()->json(['message' => 'No orders found for this table'], 404);
        }

        // واکشی آیتم‌های منو مرتبط با آخرین سفارش


        // بازگرداندن داده‌ها به صورت JSON
        return response()->json($order, 202);

    }

    public function update(Request $req, $id,$unique_key)
    {
        $companyId = auth()->user()->company_id;
        $req->validate($this->orderItemsRules($companyId), $this->orderItemsMessages());

        try {

            // یافتن سفارش بر اساس شناسه (فقط سفارش‌های همین کافه)
            $order = Order::where('id', $id)
                ->where('unique_key',$unique_key)
                ->where('company_id', $companyId)
                ->first();

            if (!$order) {
                return response()->json(['message' => 'سفارش پیدا نشد.'], 404);
            }

            if (! in_array($order->status, [OrderStatus::Registration, OrderStatus::Edit], true)) {
                return response()->json(['message' => 'این سفارش دیگر قابل ویرایش نیست.'], 422);
            }

            DB::beginTransaction();

            // به‌روزرسانی اطلاعات سفارش
//            $order->customer_name = $req->input('customer_name');
//            $order->customer_phone = $req->input('customer_phone');
            $order->status = OrderStatus::Edit;
            $order->update();

            // به‌روزرسانی آیتم‌های منوی مرتبط با استفاده از sync
            $order->menu_item()->sync($this->pivotData($req->input('ordersItem'), $companyId));
            DB::commit();

            return response(['message'=>'سفارش با موفقیت بروزرسانی شد.']);
        } catch (\Throwable $e) {
            if (DB::transactionLevel() > 0) {
                DB::rollBack();
            }
            report($e);
            return response()->json(['message' => 'بروزرسانی سفارش با خطا مواجه شد. دوباره تلاش کنید.'], 500);
        }
    }

    /**
     * Validation for the ordered items: at least one, each an active item of
     * this company's menu, with a positive quantity.
     */
    private function orderItemsRules(int $companyId): array
    {
        return [
            'ordersItem'               => ['required', 'array', 'min:1'],
            'ordersItem.*.id'          => ['required', 'integer', 'distinct', Rule::exists('menu_items', 'id')->where('company_id', $companyId)->whereNull('deleted_at')],
            'ordersItem.*.qty'         => ['required', 'integer', 'min:1', 'max:999'],
            'ordersItem.*.description' => ['nullable', 'string', 'max:255'],
        ];
    }

    private function orderItemsMessages(): array
    {
        return [
            'ordersItem.required'    => 'سفارش مشتری را وارد کنید .',
            'ordersItem.min'         => 'سفارش مشتری را وارد کنید .',
            'ordersItem.*.id.exists' => 'یکی از آیتم‌های سفارش معتبر نیست.',
            'ordersItem.*.qty.min'   => 'تعداد هر آیتم باید حداقل ۱ باشد.',
        ];
    }

    /**
     * Pivot rows for attach()/sync(), with the current price of each item.
     */
    private function pivotData(array $items, int $companyId): array
    {
        $prices = MenuItem::where('company_id', $companyId)
            ->whereIn('id', array_column($items, 'id'))
            ->pluck('price', 'id');

        $data = [];
        foreach ($items as $item) {
            $data[$item['id']] = [
                'qty'         => $item['qty'],
                'description' => $item['description'] ?? null,
                'per'         => $prices[$item['id']],
            ];
        }
        return $data;
    }

    public function subscription_code(Request $request)
    {
        $request->validate([
            'subscription_code_value' => ['required','integer','max:120000','exists:customers,id'],
        ],[
            'subscription_code_value.required' => 'کد اشتراک خالیست .',
            'subscription_code_value.integer' => 'کد اشتراک عدد است.',
            'subscription_code_value.exists' => 'مشتری با این کد اشتراک وجود ندارد.',
            'subscription_code_value.max' => 'طول کد اشتراک مشتری بیشتر از حد مجاز هست.',
        ]);
        $customer = Customer::findOrFail($request->input('subscription_code_value'));
        return response()->json(['name'=>$customer->name, 'phone'=>$customer->phone]);
    }
}
