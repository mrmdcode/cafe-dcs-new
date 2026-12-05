<?php
namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use App\Jobs\SendMessageCreateUserJob;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class ManagerEmployeeController extends Controller
{
    public function index(Request $request)
    {
        $showDismissed = $request->boolean('dismissed');

        $employees = $this->staffQuery()
            ->when(
                $showDismissed,
                fn ($q) => $q->where('work_status', 'dismissal'),
                // NULL work_status counts as active (a plain "!= dismissal" would hide those rows).
                fn ($q) => $q->where(fn ($q) => $q->whereNull('work_status')->orWhere('work_status', '!=', 'dismissal'))
            )
            ->orderByRaw("CASE WHEN work_status = 'suspension' THEN 1 ELSE 0 END")
            ->orderBy('name')
            ->get();

        $dismissedCount = $this->staffQuery()->where('work_status', 'dismissal')->count();

        return view('dashboard.company.manager.employee', [
            'employees'      => $employees,
            'showDismissed'  => $showDismissed,
            'dismissedCount' => $dismissedCount,
            'positions'      => User::STAFF_POSITIONS,
            'workStatuses'   => User::WORK_STATUSES,
        ]);
    }

    public function create()
    {
        return redirect()->route('company.employee.index');
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);

        $password = $this->newPassword();
        $email    = $this->newEmail($data['position']);

        $user = User::create($data + [
            'email'      => $email,
            'password'   => Hash::make($password),
            'company_id' => auth()->user()->company_id,
        ]);

        if ($user->phone_number) {
            dispatch(new SendMessageCreateUserJob($user->name, $email, $password, $user->phone_number));
        }

        return redirect()->route('company.employee.index')
            ->with('status', 'success')
            ->with('message', $user->name . ' با موفقیت به پرسنل اضافه شد.')
            ->with('credentials', ['name' => trim($user->name . ' ' . $user->family), 'email' => $email, 'password' => $password]);
    }

    /** JSON for older callers; the page itself embeds the data it needs. */
    public function show(string $id)
    {
        return response()->json(['employee' => $this->findEmployee($id)]);
    }

    public function edit(string $id)
    {
        return redirect()->route('company.employee.index');
    }

    public function update(Request $request, string $id)
    {
        $employee = $this->findEmployee($id);
        $employee->update($this->validated($request, $employee));

        return redirect()->route('company.employee.index')
            ->with('status', 'success')
            ->with('message', 'اطلاعات ' . $employee->name . ' ذخیره شد.');
    }

    public function destroy(string $id)
    {
        return $this->dismissal($id);
    }

    public function suspension($employee)
    {
        return $this->setWorkStatus($employee, 'suspension', 'کاربر به حالت معلق درآمد و دیگر نمی‌تواند وارد پنل شود.');
    }

    public function de_suspension($employee)
    {
        return $this->setWorkStatus($employee, 'contract', 'کاربر از حالت معلق درآمد.');
    }

    public function dismissal($employee)
    {
        return $this->setWorkStatus($employee, 'dismissal', 'کاربر اخراج شد و دسترسی او به پنل قطع شد.');
    }

    /** Give the employee a new password and show it to the manager once. */
    public function reset_password($employee)
    {
        $employee = $this->findEmployee($employee);
        $password = $this->newPassword();
        $employee->forceFill(['password' => Hash::make($password)])->save();

        if ($employee->phone_number) {
            dispatch(new SendMessageCreateUserJob($employee->name, $employee->email, $password, $employee->phone_number));
        }

        return redirect()->route('company.employee.index')
            ->with('status', 'success')
            ->with('message', 'رمز عبور جدید برای ' . $employee->name . ' ساخته شد.')
            ->with('credentials', ['name' => trim($employee->name . ' ' . $employee->family), 'email' => $employee->email, 'password' => $password]);
    }

    // ------------------------------------------------------------------

    private function staffQuery()
    {
        return User::where('company_id', auth()->user()->company_id)
            ->where(fn ($q) => $q->whereNull('position')->orWhere('position', '!=', 'manager'));
    }

    private function findEmployee($id): User
    {
        return $this->staffQuery()->whereKey($id)->firstOrFail();
    }

    private function setWorkStatus($employee, string $status, string $message)
    {
        $employee = $this->findEmployee($employee);
        $employee->work_status = $status;
        $employee->save();

        return redirect()->route('company.employee.index')
            ->with('status', 'success')
            ->with('message', $message);
    }

    private function validated(Request $request, ?User $employee = null): array
    {
        // Persian/Arabic digits typed on phones are accepted.
        $digits = fn ($v) => is_string($v) ? strtr(trim($v), ['۰' => '0', '۱' => '1', '۲' => '2', '۳' => '3', '۴' => '4', '۵' => '5', '۶' => '6', '۷' => '7', '۸' => '8', '۹' => '9', '٠' => '0', '١' => '1', '٢' => '2', '٣' => '3', '٤' => '4', '٥' => '5', '٦' => '6', '٧' => '7', '٨' => '8', '٩' => '9']) : $v;
        $request->merge(collect(['phone_number', 'national_id', 'telegram_phone', 'age'])
            ->mapWithKeys(fn ($k) => [$k => $digits($request->input($k))])->all());

        $statuses = array_keys(User::WORK_STATUSES);
        if (! $employee) {
            $statuses = array_diff($statuses, ['dismissal']); // hiring someone as "dismissed" makes no sense
        }

        return $request->validate([
            'name'           => ['required', 'string', 'max:60'],
            'family'         => ['required', 'string', 'max:60'],
            'position'       => ['required', Rule::in(array_keys(User::STAFF_POSITIONS))],
            'work_status'    => ['required', Rule::in($statuses)],
            'national_id'    => ['required', 'digits:10', Rule::unique('users', 'national_id')->ignore($employee?->id)],
            'phone_number'   => ['nullable', 'regex:/^09\d{9}$/'],
            'age'            => ['nullable', 'integer', 'between:14,90'],
            'state'          => ['nullable', 'string', 'max:60'],
            'city'           => ['nullable', 'string', 'max:60'],
            'address'        => ['nullable', 'string', 'max:255'],
            'telegram_phone' => ['nullable', 'regex:/^09\d{9}$/', Rule::unique('users', 'telegram_phone')->ignore($employee?->id)],
            'telegram_id'    => ['nullable', 'string', 'max:64', Rule::unique('users', 'telegram_id')->ignore($employee?->id)],
            'static_ip'      => ['nullable', 'ip'],
        ], [
            'national_id.unique'   => 'این کد ملی قبلاً برای کاربر دیگری ثبت شده است.',
            'national_id.digits'   => 'کد ملی باید ۱۰ رقم باشد.',
            'phone_number.regex'   => 'شماره موبایل باید مثل 09121234567 باشد.',
            'telegram_phone.regex' => 'شماره تلگرام باید مثل 09121234567 باشد.',
        ], [
            'name' => 'نام', 'family' => 'نام خانوادگی', 'position' => 'سمت', 'work_status' => 'نوع همکاری',
            'national_id' => 'کد ملی', 'phone_number' => 'شماره موبایل', 'age' => 'سن', 'state' => 'استان',
            'city' => 'شهر', 'address' => 'آدرس', 'telegram_phone' => 'شماره تلگرام', 'telegram_id' => 'آیدی تلگرام',
            'static_ip' => 'آی‌پی ورود',
        ]);
    }

    private function newPassword(): string
    {
        // Easy to read out loud or type on a phone: no look-alike characters.
        $alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
        $password = '';
        for ($i = 0; $i < 10; $i++) {
            $password .= $alphabet[random_int(0, strlen($alphabet) - 1)];
        }
        return $password;
    }

    /**
     * Login email for a new employee, e.g. kafar.cashier3@cafe-dcs.ir; always unique.
     * It is on our own domain: an address on a public provider (gmail.com) may belong
     * to a stranger, who could then take the account over with "forgot password".
     */
    private function newEmail(string $position): string
    {
        $prefix = Str::slug(auth()->user()->company->username ?? 'cafe', '') . '.' . str_replace('_', '', $position);
        $domain = env('MAIL_DOMAIN') ?: (parse_url(config('app.url'), PHP_URL_HOST) ?: 'localhost');

        for ($n = 1; ; $n++) {
            $email = "{$prefix}{$n}@{$domain}";
            if (! User::withTrashed()->where('email', $email)->exists()) {
                return $email;
            }
        }
    }
}
