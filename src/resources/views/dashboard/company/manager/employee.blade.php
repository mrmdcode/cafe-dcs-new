@extends('Layouts.app')
@section('title', 'پرسنل')
@section('aside_menu')
    @include('dashboard.company.manager._partial._menu')
@endsection
@section('top_menu')
    @include('dashboard.company.manager._partial._topMenu')
@endsection
@section('css')
    <link rel="stylesheet" href="{{ asset('assets/css/manager-pages.css') }}?v=2">
@endsection

@php
    $statusTone = [
        'permanent_employment' => 'green', 'temporary_employment' => 'blue', 'contract' => 'blue',
        'contractor' => 'gray', 'suspension' => 'amber', 'dismissal' => 'red',
    ];
    $positionIcon = ['cashier' => 'ri-bank-card-line', 'order_recipient' => 'ri-file-list-3-line', 'preparation' => 'ri-cup-line', 'waiter' => 'ri-user-smile-line'];
    $active = $employees->reject(fn ($e) => $e->isBlocked());
    $suspendedCount = $employees->filter(fn ($e) => trim((string) $e->work_status) === 'suspension')->count();
@endphp

@section('content')
<div class="mp-page" id="employees-page">

    <div class="mp-head">
        <div>
            <h3 class="mp-title">پرسنل</h3>
            <p class="mp-subtitle">
                @if ($showDismissed)
                    پرسنلی که اخراج شده‌اند. دسترسی آنها به پنل قطع است.
                @else
                    حساب کاربری پرسنل کافه، سمت و وضعیت همکاری آنها.
                @endif
            </p>
        </div>
        <div class="mp-head__actions">
            @if ($showDismissed)
                <a href="{{ route('company.employee.index') }}" class="mp-btn mp-btn--ghost"><i class="ri-arrow-right-line"></i> پرسنل فعال</a>
            @else
                @if ($dismissedCount)
                    <a href="{{ route('company.employee.index', ['dismissed' => 1]) }}" class="mp-btn mp-btn--ghost">اخراج‌شده‌ها <span class="mp-count">{{ $dismissedCount }}</span></a>
                @endif
                <button type="button" class="mp-btn mp-btn--primary" data-employee-new><i class="ri-user-add-line"></i> افزودن پرسنل</button>
            @endif
        </div>
    </div>

    @if (session('credentials'))
        @php $cred = session('credentials'); @endphp
        <div class="mp-cred" role="status">
            <div class="mp-cred__icon"><i class="ri-key-2-line"></i></div>
            <div class="mp-cred__body">
                <strong>اطلاعات ورود {{ $cred['name'] }}</strong>
                <p>این رمز فقط همین یک بار نمایش داده می‌شود. آن را به همکارتان بدهید. اگر شماره موبایل ثبت شده باشد، پیامک هم می‌شود.</p>
                <div class="mp-cred__fields">
                    <div class="mp-cred__field"><span>ایمیل</span><code dir="ltr">{{ $cred['email'] }}</code>
                        <button type="button" class="mp-icon-btn" data-copy="{{ $cred['email'] }}" title="کپی"><i class="ri-file-copy-line"></i></button></div>
                    <div class="mp-cred__field"><span>رمز عبور</span><code dir="ltr">{{ $cred['password'] }}</code>
                        <button type="button" class="mp-icon-btn" data-copy="{{ $cred['password'] }}" title="کپی"><i class="ri-file-copy-line"></i></button></div>
                </div>
            </div>
        </div>
    @elseif (session('message'))
        <div class="mp-alert mp-alert--{{ session('status') === 'error' ? 'error' : 'ok' }}" role="status">
            <i class="{{ session('status') === 'error' ? 'ri-error-warning-line' : 'ri-checkbox-circle-line' }}"></i>
            <span>{{ session('message') }}</span>
        </div>
    @endif

    @unless ($showDismissed)
        <div class="mp-stats">
            <div class="mp-stat">
                <span class="mp-stat__icon mp-tone-violet"><i class="ri-team-line"></i></span>
                <div><b>{{ $active->count() }}</b><small>پرسنل فعال</small></div>
            </div>
            @foreach ($positions as $key => $label)
                <div class="mp-stat">
                    <span class="mp-stat__icon mp-tone-blue"><i class="{{ $positionIcon[$key] }}"></i></span>
                    <div><b>{{ $active->where('position', $key)->count() }}</b><small>{{ $label }}</small></div>
                </div>
            @endforeach
            @if ($suspendedCount)
                <div class="mp-stat">
                    <span class="mp-stat__icon mp-tone-amber"><i class="ri-pause-circle-line"></i></span>
                    <div><b>{{ $suspendedCount }}</b><small>معلق</small></div>
                </div>
            @endif
        </div>
    @endunless

    <div class="mp-card">
        @if ($employees->isNotEmpty())
            <div class="mp-toolbar">
                <div class="mp-search">
                    <i class="ri-search-line"></i>
                    <input type="search" id="employee-search" placeholder="جستجو با نام، موبایل یا ایمیل…" autocomplete="off">
                </div>
                <div class="mp-chips" id="employee-filter">
                    <button type="button" class="mp-chip is-active" data-position="">همه</button>
                    @foreach ($positions as $key => $label)
                        <button type="button" class="mp-chip" data-position="{{ $key }}">{{ $label }}</button>
                    @endforeach
                </div>
            </div>

            <div class="table-responsive">
                <table class="mp-table">
                    <thead>
                    <tr>
                        <th>نام</th>
                        <th>سمت</th>
                        <th>وضعیت همکاری</th>
                        <th>موبایل</th>
                        <th>ایمیل ورود</th>
                        <th class="text-end">عملیات</th>
                    </tr>
                    </thead>
                    <tbody>
                    @foreach ($employees as $employee)
                        @php
                            $status = trim((string) $employee->work_status);
                            $fullName = trim($employee->name . ' ' . $employee->family);
                            $editData = $employee->only(['id', 'name', 'family', 'position', 'age', 'phone_number', 'national_id', 'state', 'city', 'address', 'telegram_phone', 'telegram_id', 'static_ip']) + ['work_status' => $status];
                        @endphp
                        <tr data-employee-row
                            data-position="{{ $employee->position }}"
                            data-search="{{ mb_strtolower($fullName . ' ' . $employee->phone_number . ' ' . $employee->email . ' ' . $employee->national_id) }}"
                            class="{{ $employee->isBlocked() ? 'is-muted' : '' }}">
                            <td>
                                <div class="mp-person">
                                    <span class="mp-avatar" data-tone="{{ $employee->id % 6 }}">{{ mb_substr($employee->name ?: '?', 0, 1) }}</span>
                                    <div>
                                        <b>{{ $fullName ?: '—' }}</b>
                                        <small>{{ collect([$employee->city, $employee->age ? $employee->age . ' ساله' : null])->filter()->join(' · ') ?: 'بدون اطلاعات تکمیلی' }}</small>
                                    </div>
                                </div>
                            </td>
                            <td>
                                @if (isset($positions[$employee->position]))
                                    <span class="mp-badge mp-tone-blue"><i class="{{ $positionIcon[$employee->position] }}"></i> {{ $positions[$employee->position] }}</span>
                                @else
                                    <span class="mp-badge mp-tone-gray">نامشخص</span>
                                @endif
                            </td>
                            <td>
                                @if (isset($workStatuses[$status]))
                                    <span class="mp-badge mp-tone-{{ $statusTone[$status] }}"><span class="mp-dot"></span>{{ $workStatuses[$status] }}</span>
                                @else
                                    <span class="mp-badge mp-tone-gray"><span class="mp-dot"></span>ثبت نشده</span>
                                @endif
                            </td>
                            <td dir="ltr" class="text-end">{{ $employee->phone_number ?: '—' }}</td>
                            <td>
                                <span class="mp-email" dir="ltr">{{ $employee->email }}</span>
                                <button type="button" class="mp-icon-btn mp-icon-btn--sm" data-copy="{{ $employee->email }}" title="کپی ایمیل"><i class="ri-file-copy-line"></i></button>
                            </td>
                            <td class="text-end">
                                <div class="mp-actions">
                                    @unless ($status === 'dismissal')
                                        <button type="button" class="mp-btn mp-btn--sm mp-btn--soft" data-employee-edit="{{ json_encode($editData, JSON_UNESCAPED_UNICODE) }}">
                                            <i class="ri-edit-line"></i> ویرایش
                                        </button>
                                    @endunless
                                    <div class="dropdown">
                                        <button class="mp-icon-btn" type="button" data-bs-toggle="dropdown" aria-expanded="false" title="بیشتر"><i class="ri-more-2-fill"></i></button>
                                        <ul class="dropdown-menu dropdown-menu-start mp-menu">
                                            @if ($status === 'dismissal')
                                                <li><button class="dropdown-item" data-action="{{ route('company.employee.de_suspension', $employee->id) }}" data-confirm="{{ $fullName }} دوباره به پرسنل برگردد؟"><i class="ri-user-follow-line"></i> بازگرداندن به کار</button></li>
                                            @else
                                                <li><button class="dropdown-item" data-action="{{ route('company.employee.reset_password', $employee->id) }}" data-confirm="برای {{ $fullName }} رمز عبور جدید ساخته شود؟ رمز فعلی دیگر کار نمی‌کند."><i class="ri-lock-password-line"></i> ساخت رمز عبور جدید</button></li>
                                                @if ($status === 'suspension')
                                                    <li><button class="dropdown-item" data-action="{{ route('company.employee.de_suspension', $employee->id) }}"><i class="ri-play-circle-line"></i> خارج کردن از تعلیق</button></li>
                                                @else
                                                    <li><button class="dropdown-item" data-action="{{ route('company.employee.suspension', $employee->id) }}" data-confirm="{{ $fullName }} معلق شود؟ تا خارج کردن از تعلیق نمی‌تواند وارد پنل شود."><i class="ri-pause-circle-line"></i> معلق کردن</button></li>
                                                @endif
                                                <li><hr class="dropdown-divider"></li>
                                                <li><button class="dropdown-item text-danger" data-action="{{ route('company.employee.dismissal', $employee->id) }}" data-confirm="{{ $fullName }} اخراج شود؟ دسترسی او به پنل قطع می‌شود." data-danger><i class="ri-user-unfollow-line"></i> اخراج</button></li>
                                            @endif
                                        </ul>
                                    </div>
                                </div>
                            </td>
                        </tr>
                    @endforeach
                    </tbody>
                </table>
            </div>
            <div class="mp-empty mp-empty--filtered" id="employee-no-match" hidden>
                <i class="ri-search-eye-line"></i>
                <p>کسی با این مشخصات پیدا نشد.</p>
            </div>
        @else
            <div class="mp-empty">
                <i class="ri-team-line"></i>
                @if ($showDismissed)
                    <p>هیچ پرسنل اخراج‌شده‌ای وجود ندارد.</p>
                @else
                    <h5>هنوز پرسنلی اضافه نکرده‌اید</h5>
                    <p>برای صندوقدار، سفارش‌گیرنده و بقیه همکارانتان حساب کاربری بسازید.</p>
                    <button type="button" class="mp-btn mp-btn--primary" data-employee-new><i class="ri-user-add-line"></i> افزودن اولین نفر</button>
                @endif
            </div>
        @endif
    </div>
</div>

{{-- single form for status actions (POST + CSRF) --}}
<form method="post" id="employee-action-form" hidden>@csrf</form>

@include('dashboard.company.manager._partial._employee_form')
@endsection

@section('js')
<script>
(function () {
    // ---------- search & filter ----------
    const rows = [...document.querySelectorAll('[data-employee-row]')];
    const search = document.getElementById('employee-search');
    const noMatch = document.getElementById('employee-no-match');
    let position = '';

    function applyFilter() {
        const q = (search?.value || '').trim().toLowerCase();
        let shown = 0;
        rows.forEach(row => {
            const ok = (!position || row.dataset.position === position) && (!q || row.dataset.search.includes(q));
            row.style.display = ok ? '' : 'none';
            if (ok) shown++;
        });
        if (noMatch) noMatch.hidden = shown > 0;
    }
    search?.addEventListener('input', applyFilter);
    document.querySelectorAll('#employee-filter [data-position]').forEach(chip => chip.addEventListener('click', () => {
        document.querySelectorAll('#employee-filter .mp-chip').forEach(c => c.classList.toggle('is-active', c === chip));
        position = chip.dataset.position;
        applyFilter();
    }));

    // ---------- copy ----------
    document.addEventListener('click', e => {
        const btn = e.target.closest('[data-copy]');
        if (!btn) return;
        navigator.clipboard?.writeText(btn.dataset.copy).then(() => {
            const icon = btn.querySelector('i');
            icon.className = 'ri-check-line';
            setTimeout(() => icon.className = 'ri-file-copy-line', 1200);
        });
    });

    // ---------- status actions ----------
    const actionForm = document.getElementById('employee-action-form');
    document.querySelectorAll('[data-action]').forEach(btn => btn.addEventListener('click', () => {
        const go = () => { actionForm.action = btn.dataset.action; actionForm.submit(); };
        if (!btn.dataset.confirm) return go();
        Swal.fire({
            title: btn.dataset.confirm,
            icon: btn.hasAttribute('data-danger') ? 'warning' : 'question',
            showCancelButton: true,
            confirmButtonText: 'بله',
            cancelButtonText: 'انصراف',
            confirmButtonColor: btn.hasAttribute('data-danger') ? '#e5484d' : '#757FEF',
        }).then(r => r.isConfirmed && go());
    }));
})();
</script>
@endsection
