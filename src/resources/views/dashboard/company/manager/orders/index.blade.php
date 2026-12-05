@extends('Layouts.app')
@section('aside_menu')
    @include('dashboard.company.manager._partial._menu')
@endsection
@section('top_menu')
    @include('dashboard.company.manager._partial._topMenu')
@endsection
@section('title', 'سفارش‌ها')
@section('content')
@php
    $statuses = \App\Enums\OrderStatus::cases();
    $activeStatus = request('status');
    $period = request('today') ? 'today' : (request('yesterday') ? 'yesterday' : (request('older') ? 'older' : ''));
    $hasFilters = request()->hasAny(['customer_name', 'location', 'invoice', 'today', 'yesterday', 'older', 'paid', 'status', 'date_from', 'date_to']);
    $statusIcon = ['registration' => 'ri-file-add-line', 'edit' => 'ri-edit-2-line', 'finish' => 'ri-restaurant-line', 'paid' => 'ri-checkbox-circle-line', 'cancelled' => 'ri-close-circle-line'];
    $statusTone = ['registration' => 'gray', 'edit' => 'amber', 'finish' => 'blue', 'paid' => 'green', 'cancelled' => 'red'];
    $fmtDate = new \IntlDateFormatter('fa_IR@calendar=persian', \IntlDateFormatter::NONE, \IntlDateFormatter::NONE, config('app.timezone'), \IntlDateFormatter::TRADITIONAL, 'd MMMM');
    $when = function ($date) use ($fmtDate) {
        if (! $date) return '';
        $time = $date->format('H:i');
        if ($date->isToday()) return "امروز، $time";
        if ($date->isYesterday()) return "دیروز، $time";
        return $fmtDate->format($date) . "، $time";
    };
    // Keep the search fields when a period / status chip is clicked, and the reverse.
    $keep = fn (array $extra, array $drop = []) => request()->fullUrlWithQuery(array_fill_keys(array_merge(['page', 'today', 'yesterday', 'older', 'paid'], $drop), null) + $extra);
@endphp

<div class="mp-page">
    <div class="mp-head">
        <div>
            <h3 class="mp-title">سفارش‌ها</h3>
            <p class="mp-subtitle">همه سفارش‌های کافه؛ جستجو، فاکتور و تغییر وضعیت.</p>
        </div>
        <div class="mp-head__actions">
            <button type="button" class="mp-btn mp-btn--ghost" onclick="QZPrinter.changePrinter()"><i class="ri-printer-line"></i> تغییر پرینتر</button>
            <button type="button" class="mp-btn mp-btn--primary" data-bs-toggle="modal" data-bs-target="#add_order"><i class="ri-add-line"></i> سفارش جدید</button>
        </div>
    </div>

    @if (session('success'))
        <div class="mp-alert mp-alert--ok"><i class="ri-checkbox-circle-line"></i><span>{{ session('success') }}</span></div>
    @endif
    @if (session('error'))
        <div class="mp-alert mp-alert--error"><i class="ri-error-warning-line"></i><span>{{ session('error') }}</span></div>
    @endif

    {{-- today at a glance; each card filters today's orders by that status --}}
    <div class="mp-stats">
        <a class="mp-stat {{ $period === 'today' && ! $activeStatus ? 'is-active' : '' }}" href="{{ route('company.order.index', ['today' => 1]) }}">
            <span class="mp-stat__icon mp-tone-violet"><i class="ri-shopping-bag-3-line"></i></span>
            <div><b>{{ number_format($todayCounts->sum()) }}</b><small>سفارش امروز</small></div>
        </a>
        <div class="mp-stat">
            <span class="mp-stat__icon mp-tone-green"><i class="ri-money-dollar-circle-line"></i></span>
            <div><b>{{ number_format($todaySales) }}</b><small>جمع سفارش‌های امروز (تومان)</small></div>
        </div>
        @foreach (['registration', 'finish', 'paid', 'cancelled'] as $key)
            @php $case = \App\Enums\OrderStatus::from($key); @endphp
            <a class="mp-stat {{ $period === 'today' && $activeStatus === $key ? 'is-active' : '' }}" href="{{ route('company.order.index', ['today' => 1, 'status' => $key]) }}">
                <span class="mp-stat__icon mp-tone-{{ $statusTone[$key] }}"><i class="{{ $statusIcon[$key] }}"></i></span>
                <div><b>{{ number_format($todayCounts[$key] ?? 0) }}</b><small>{{ $case->label() }} امروز</small></div>
            </a>
        @endforeach
    </div>

    <div class="mp-card">
        <div class="mp-filters">
            <form method="GET" action="{{ request()->url() }}" class="mp-filters__row">
                @foreach (['today', 'yesterday', 'older', 'status'] as $k)
                    @if (request()->filled($k))<input type="hidden" name="{{ $k }}" value="{{ request($k) }}">@endif
                @endforeach
                <div class="mp-search">
                    <i class="ri-hashtag"></i>
                    <input type="search" name="invoice" value="{{ request('invoice') }}" placeholder="شماره سفارش یا کد فاکتور" dir="auto">
                </div>
                <input type="search" class="mp-field-sm" name="customer_name" value="{{ request('customer_name') }}" placeholder="نام مشتری">
                <input type="search" class="mp-field-sm" name="location" value="{{ request('location') }}" placeholder="میز">
                <button type="submit" class="mp-btn mp-btn--soft"><i class="ri-search-line"></i> جستجو</button>
                @if ($hasFilters)
                    <a href="{{ request()->url() }}" class="mp-btn mp-btn--ghost"><i class="ri-close-line"></i> حذف فیلترها</a>
                @endif
            </form>

            <div class="mp-filters__row">
                <span class="mp-filters__label">زمان:</span>
                <div class="mp-chips">
                    <a class="mp-chip {{ $period === '' ? 'is-active' : '' }}" href="{{ $keep([]) }}">همه</a>
                    <a class="mp-chip {{ $period === 'today' ? 'is-active' : '' }}" href="{{ $keep(['today' => 1]) }}">امروز</a>
                    <a class="mp-chip {{ $period === 'yesterday' ? 'is-active' : '' }}" href="{{ $keep(['yesterday' => 1]) }}">دیروز</a>
                    <a class="mp-chip {{ $period === 'older' ? 'is-active' : '' }}" href="{{ $keep(['older' => 1]) }}">قدیمی‌تر</a>
                </div>
                <span class="mp-filters__label ms-md-3">وضعیت:</span>
                <div class="mp-chips">
                    <a class="mp-chip {{ ! $activeStatus && ! request('paid') ? 'is-active' : '' }}" href="{{ request()->fullUrlWithQuery(['status' => null, 'paid' => null, 'page' => null]) }}">همه</a>
                    @foreach ($statuses as $case)
                        <a class="mp-chip {{ $activeStatus === $case->value ? 'is-active' : '' }}" href="{{ request()->fullUrlWithQuery(['status' => $case->value, 'paid' => null, 'page' => null]) }}">{{ $case->label() }}</a>
                    @endforeach
                </div>
            </div>
        </div>

        @if ($orders->count())
            <div class="table-responsive">
                <table class="mp-table">
                    <thead>
                    <tr>
                        <th>سفارش</th>
                        <th>مشتری</th>
                        <th>میز</th>
                        <th>مبلغ</th>
                        <th>سفارش‌گیرنده</th>
                        <th>وضعیت</th>
                        <th class="text-end">عملیات</th>
                    </tr>
                    </thead>
                    <tbody>
                    @foreach ($orders as $order)
                        @php
                            $total = $order->menu_item->sum(fn ($item) => $item->pivot->per * $item->pivot->qty);
                            $itemsCount = $order->menu_item->sum(fn ($item) => $item->pivot->qty);
                            $raw = $order->getRawOriginal('status');
                            $closed = in_array($raw, ['finish', 'paid', 'cancelled'], true) || $order->trashed();
                        @endphp
                        <tr class="{{ $order->trashed() ? 'is-deleted' : '' }}">
                            <td>
                                <span class="mp-order-no">#{{ $order->id }}</span>
                                <span class="mp-order-time">{{ $when($order->created_at) }}</span>
                            </td>
                            <td>
                                @if ($order->customer)
                                    <b>{{ $order->customer->name }}</b>
                                    @if ($order->customer->phone)<span class="mp-order-time" dir="ltr">{{ $order->customer->phone }}</span>@endif
                                @else
                                    <span class="text-muted">مهمان</span>
                                @endif
                            </td>
                            <td>
                                @if ($order->table)
                                    <span class="mp-badge mp-tone-violet"><i class="ri-table-line"></i> {{ $order->table->name }}</span>
                                @else
                                    <span class="mp-badge mp-tone-gray"><i class="ri-takeaway-line"></i> بیرون‌بر</span>
                                @endif
                            </td>
                            <td>
                                <span class="mp-money">{{ number_format($total) }}<small>تومان</small></span>
                                <span class="mp-order-time">{{ $itemsCount }} قلم</span>
                            </td>
                            <td>{{ trim(($order->order_recipient->name ?? '') . ' ' . ($order->order_recipient->family ?? '')) ?: '—' }}</td>
                            <td>
                                @if ($order->trashed())
                                    <span class="mp-badge mp-tone-red"><span class="mp-dot"></span>حذف شده</span>
                                @else
                                    <span class="mp-badge mp-tone-{{ $statusTone[$raw] ?? 'gray' }}"><span class="mp-dot"></span>{{ $order->status->label() }}</span>
                                @endif
                            </td>
                            <td class="text-end">
                                <div class="mp-actions">
                                    <button type="button" class="mp-btn mp-btn--sm mp-btn--soft view-btn" data-id="{{ $order->id }}" data-key="{{ $order->unique_key }}">
                                        <i class="ri-eye-line"></i> جزئیات
                                    </button>
                                    <a href="{{ route('company.orders.edit', $order) }}" class="mp-icon-btn {{ $closed ? 'is-disabled' : '' }}"
                                       title="{{ $closed ? 'سفارش بسته شده و قابل ویرایش نیست' : 'ویرایش' }}" @if ($closed) aria-disabled="true" tabindex="-1" style="pointer-events:none;opacity:.35" @endif>
                                        <i class="ri-edit-line"></i>
                                    </a>
                                    <a href="{{ route('company.orders.factor', [$order->id, $order->unique_key]) }}" target="_blank" class="mp-icon-btn" title="فاکتور">
                                        <i class="ri-file-text-line"></i>
                                    </a>
                                </div>
                            </td>
                        </tr>
                    @endforeach
                    </tbody>
                </table>
            </div>

            <div class="mp-pagination">
                <span>نمایش {{ number_format($orders->firstItem()) }} تا {{ number_format($orders->lastItem()) }} از {{ number_format($orders->total()) }} سفارش</span>
                {{ $orders->onEachSide(1)->links('pagination::bootstrap-5') }}
            </div>
        @else
            <div class="mp-empty">
                <i class="ri-file-search-line"></i>
                @if ($hasFilters)
                    <h5>سفارشی با این فیلترها پیدا نشد</h5>
                    <p>فیلترها را تغییر دهید یا همه را حذف کنید.</p>
                    <a href="{{ request()->url() }}" class="mp-btn mp-btn--ghost">حذف فیلترها</a>
                @else
                    <h5>هنوز سفارشی ثبت نشده</h5>
                    <p>سفارش‌هایی که سفارش‌گیرنده یا صندوق ثبت می‌کنند اینجا می‌آیند.</p>
                    <button type="button" class="mp-btn mp-btn--primary" data-bs-toggle="modal" data-bs-target="#add_order"><i class="ri-add-line"></i> ثبت اولین سفارش</button>
                @endif
            </div>
        @endif
    </div>
</div>
    <!-- Modal -->
    <div class="modal fade" id="view_order_modal" tabindex="-1" aria-labelledby="view_order_modal_label"
        aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title fs-5" id="view_order_modal_label">عنوان مدال</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <table class="table table-striped table-bordered">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>آیتم</th>
                                <th>تعداد</th>
                                <th>قیمت</th>
                                <th>قیمت کل</th>
                            </tr>
                        </thead>
                        <tbody class="items"></tbody>
                    </table>
                    <hr>
                    <div class="row">
                        <div class="col-md-6"></div>
                        <div class="col-md-3">تخفیف :</div>
                        <div class="col-md-3" id="discount">0</div>
                    </div>
                    <div class="row">
                        <div class="col-md-6"></div>
                        <div class="col-md-3">مالیات :</div>
                        <div class="col-md-3" id="tax">0</div>
                    </div>
                    <div class="row">
                        <div class="col-md-6"></div>
                        <div class="col-md-3">مجموع :</div>
                        <div class="col-md-3" id="total_all">0</div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-danger text-white" data-bs-dismiss="modal">بستن</button>
                    <button type="button" class="btn btn-danger text-white" id="delete">حذف</button>
                    <button type="button" class="btn btn-primary text-white" id="print">پرینت</button>
                    <button type="button" class="btn btn-primary text-white" id="finish"
                        title="ارسال به سر میر">اتمام آماده سازی</button>
                    <button type="button" class="btn btn-primary text-white" id="paid">پرداخت</button>
                </div>
            </div>
        </div>
    </div>
    <!-- Modal Add Orders (Server‑side form) -->
    <div class="modal fade" id="add_order" tabindex="-1" aria-labelledby="order_register_label" aria-hidden="true">
        <div class="modal-dialog modal-xl">
            <div class="modal-content">
                <form method="POST" action="{{ route('company.orders.store') }}" id="orderForm">
                    @csrf
                    <div class="modal-header">
                        <h1 class="modal-title fs-5">ثبت سفارش جدید</h1>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <!-- Customer & Table (unchanged) -->
                        <div class="row mb-3">
                            <div class="col-md-6">
                                <input type="text" name="customer_name" class="form-control" placeholder="نام مشتری">
                            </div>
                            <div class="col-md-6">
                                <input type="text" name="customer_phone" class="form-control"
                                    placeholder="شماره مشتری">
                            </div>
                        </div>
                        <div class="mb-3">
                            <select name="table_id" class="form-select">
                                <option value="">بدون میز</option>
                                @foreach ($tables as $table)
                                    <option value="{{ $table->id }}">{{ $table->name }}</option>
                                @endforeach
                            </select>
                        </div>

                        <hr>

                        <!-- Add item section -->
                        <div class="row mb-3">
                            <div class="col-md-4">
                                <select id="menu_select" class="form-select">
                                    <option value="">-- منو --</option>
                                    @foreach ($menus as $menu)
                                        <option value="{{ $menu['id'] }}">{{ $menu['name'] }}</option>
                                    @endforeach
                                </select>
                            </div>
                            <div class="col-md-4">
                                <select id="item_select" class="form-select" disabled>
                                    <option value="">ابتدا منو را انتخاب کنید</option>
                                </select>
                            </div>
                            <div class="col-md-2">
                                <input type="number" id="item_qty" class="form-control" value="1" min="1"
                                    placeholder="تعداد">
                            </div>
                            <div class="col-md-2">
                                <button type="button" id="add_item_btn" class="btn btn-primary w-100" disabled>افزودن به
                                    سفارش</button>
                            </div>
                        </div>
                        <div class="mb-3">
                            <input type="text" id="item_desc" class="form-control" placeholder="توضیحات (اختیاری)">
                        </div>

                        <hr>

                        <!-- Cart table -->
                        <h6>آیتم‌های انتخاب شده</h6>
                        <div class="table-responsive">
                            <table class="table table-sm table-bordered" id="cart_table">
                                <thead>
                                    <tr>
                                        <th>آیتم</th>
                                        <th>تعداد</th>
                                        <th>توضیحات</th>
                                        <th>عملیات</th>
                                    </tr>
                                </thead>
                                <tbody id="cart_body"></tbody>
                            </table>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-danger" data-bs-dismiss="modal">بستن</button>
                        <button type="submit" class="btn btn-primary" id="submit_order" disabled>ثبت سفارش</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
@endsection
@section('js')
    <script src="{{ asset('/assets/js/qz-tray.js') }}"></script>
    <script src="{{ asset('/assets/js/printer-connection.js') }}"></script>
    <script src="{{ asset('/assets/js/vendor/qrcode.js') }}"></script>
    <script src="{{ asset('/assets/js/invoice-renderer.js') }}?v=2"></script>
    <script src="{{ asset('/assets/js/view-order-actions.js') }}?v=2"></script>
    <script src="{{ asset('/assets/js/get-menu-items.js') }}"></script>
@endsection
@section('css')
    <link rel="stylesheet" href="{{ asset('assets/css/manager-pages.css') }}?v=2">
@endsection
