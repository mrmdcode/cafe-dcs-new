@extends('Layouts.app')

@section('title', 'طراحی فاکتور')

@section('aside_menu')
    @include('dashboard.company.manager._partial._menu')
@endsection

@section('top_menu')
    @include('dashboard.company.manager._partial._topMenu')
@endsection

@section('css')
    <link rel="stylesheet" href="{{ asset('assets/css/invoice-designer.css') }}?v=1">
@endsection

@section('content')
<div class="container-fluid ie-root" id="invoice-designer">

    {{-- toolbar --}}
    <div class="ie-toolbar">
        <div class="ie-toolbar__title">
            <h4>طراحی فاکتور</h4>
            <span class="ie-status" id="ie-status">ذخیره شده</span>
        </div>

        <div class="ie-toolbar__group" role="group" aria-label="عرض کاغذ">
            <span class="ie-toolbar__label">کاغذ</span>
            <div class="ie-seg" id="ie-paper">
                <button type="button" data-value="58">۵۸ میلی‌متر</button>
                <button type="button" data-value="80">۸۰ میلی‌متر</button>
            </div>
        </div>

        <div class="ie-toolbar__group">
            <span class="ie-toolbar__label">فونت</span>
            <select class="ie-select" id="ie-font">
                <option value="Tahoma">Tahoma</option>
                <option value="Vazirmatn">وزیرمتن</option>
                <option value="Arial">Arial</option>
            </select>
        </div>

        <div class="ie-toolbar__group">
            <span class="ie-toolbar__label">حاشیه</span>
            <input type="range" min="0" max="30" class="ie-range" id="ie-padding">
        </div>

        <div class="ie-toolbar__spacer"></div>

        <div class="ie-toolbar__group">
            <button type="button" class="ie-icon-btn" id="ie-undo" title="واگرد (Ctrl+Z)"><i class="ri-arrow-go-forward-line"></i></button>
            <button type="button" class="ie-icon-btn" id="ie-redo" title="ازنو (Ctrl+Y)"><i class="ri-arrow-go-back-line"></i></button>
        </div>
        <button type="button" class="ie-btn ie-btn--ghost" id="ie-reset">قالب پیش‌فرض</button>
        <button type="button" class="ie-btn ie-btn--ghost" id="ie-test-print"><i class="ri-printer-line"></i> چاپ آزمایشی</button>
        <button type="button" class="ie-btn ie-btn--primary" id="ie-save"><i class="ri-save-3-line"></i> ذخیره <kbd>Ctrl+S</kbd></button>
    </div>

    <div class="ie-workspace">

        {{-- block palette + layers --}}
        <aside class="ie-panel ie-panel--palette">
            <div class="ie-panel__head">
                <h6>بلوک‌ها</h6>
                <small>بکشید روی فاکتور یا کلیک کنید</small>
            </div>
            <div class="ie-palette" id="ie-palette"></div>

            <div class="ie-panel__head mt-3">
                <h6>لایه‌ها</h6>
                <small>ترتیب را اینجا هم می‌توانید عوض کنید</small>
            </div>
            <ul class="ie-layers" id="ie-layers"></ul>
        </aside>

        {{-- paper --}}
        <main class="ie-stage" id="ie-stage">
            <div class="ie-stage__hint"><i class="ri-drag-move-2-line"></i> بلوک‌ها را با کشیدن جابجا کنید · روی هر بلوک کلیک کنید تا تنظیماتش باز شود</div>
            <div class="ie-paper-wrap">
                <div class="ie-paper" id="ie-paper-canvas"></div>
                <div class="ie-paper-tear"></div>
            </div>
            <div class="ie-stage__zoom">
                <button type="button" class="ie-icon-btn" id="ie-zoom-out" title="کوچک‌نمایی"><i class="ri-zoom-out-line"></i></button>
                <span id="ie-zoom-label">۱۵۰٪</span>
                <button type="button" class="ie-icon-btn" id="ie-zoom-in" title="بزرگ‌نمایی"><i class="ri-zoom-in-line"></i></button>
            </div>
        </main>

        {{-- properties --}}
        <aside class="ie-panel ie-panel--props">
            <div id="ie-props"></div>
        </aside>
    </div>
</div>
@endsection

@section('js')
    <script>
        window.INVOICE_DESIGNER = {
            layout:   @json($layout),
            defaults: @json($default),
            schema:   @json($schema),
            company:  @json($preview),
            assets:   @json($assets),
            saveUrl:  @json(route('company.invoice_layout.save')),
            resetUrl: @json(route('company.invoice_layout.reset')),
            baseUrl:  @json(url('/')),
        };
    </script>
    <script src="{{ asset('assets/js/vendor/Sortable.min.js') }}"></script>
    <script src="{{ asset('assets/js/vendor/qrcode.js') }}"></script>
    <script src="{{ asset('assets/js/qz-tray.js') }}"></script>
    <script src="{{ asset('assets/js/printer-connection.js') }}"></script>
    <script src="{{ asset('assets/js/invoice-renderer.js') }}?v=2"></script>
    <script src="{{ asset('assets/js/invoice-designer.js') }}?v=1"></script>
@endsection
