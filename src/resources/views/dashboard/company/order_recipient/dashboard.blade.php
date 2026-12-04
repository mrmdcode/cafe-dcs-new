<!doctype html>
<html lang="en" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Order Taker {{$company->name}}</title>
    <link rel="stylesheet" href="{{asset('assets/css/style.css')}}">
    <link rel="stylesheet" href="{{asset('assets/css/OTdashboard.css')}}?v=3">
    <meta name="X-CSRF-TOKEN" content="{{csrf_token()}}">

</head>
<body class="ot-panel">

<div id="loader" class="ot-loader" style="display:none;">
    <div class="spinner-border" role="status" >
        <span class="visually-hidden">بارگذاری...</span>
    </div>
</div>

<form action="{{route('logout')}}" method="post" id="lgform">
    @csrf
</form>
<input type="hidden" id="X-CSRF-TOKEN" value="">

    <div class="container-fluid ot-page">
        <header class="ot-header">
            <div class="ot-header__user">
                <span class="ot-avatar">{{ mb_substr($user->name, 0, 1) }}</span>
                <span>
                    <small>سفارشگیر</small>
                    <strong>{{$user->name}}</strong>
                </span>
            </div>
            <h1 class="ot-header__title">{{$company->name}}</h1>
            <button onclick="document.getElementById('lgform').submit()" class="ot-logout">خروج</button>
        </header>

        <div class="ot-legend">
            <span><i class="ot-dot ot-dot--free"></i>آزاد</span>
            <span><i class="ot-dot ot-dot--busy"></i>سفارش ثبت‌شده</span>
            <span><i class="ot-dot ot-dot--edited"></i>ویرایش‌شده</span>
        </div>

        <div class="row fw-semibold g-3" id="tables">
            <div class="col-md-12 py-3 ">
                <button class="ot-no-table w-100" data-title="بدون میز" onclick="tableSelect(this)">بدون میز</button>
            </div>



        </div>
    </div>


<!-- Modal -->
<!-- Modal -->
<div class="modal fade ot-modal" id="order_register" tabindex="2" aria-labelledby="order_register_label" aria-hidden="true">
    <div class="modal-dialog modal-xl">
        <div class="modal-content">
            <div class="modal-header">
                <h1 class="modal-title fs-5" id="order_register_label">عنوان مدال</h1>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <div class="row">
                    <div class="col-md-5">
                        <div class="form-group mb-4">
                            <label class="label">نام مشتری</label>
                            <div class="form-group position-relative">
                                <input type="text" class="form-control text-dark ps-5 h-58" id="customer_name" name="customer_name" placeholder="نام مشتری ">
                                <i class="ri-user-line position-absolute top-50 start-0 translate-middle-y fs-20 text-gray-light ps-20"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-5">
                        <div class="form-group mb-4">
                            <label class="label">شماره مشتری</label>
                            <div class="form-group position-relative">
                                <input type="text" class="form-control text-dark ps-5 h-58" id="customer_phone" name="customer_phone" placeholder="شماره مشتری ">
                                <i class="ri-user-line position-absolute top-50 start-0 translate-middle-y fs-20 text-gray-light ps-20"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2">
                        <div class="form-group mb-4">
                            <label class="label">کد اشتراک</label>
                            <div class="form-group position-relative">
                                <input type="text" class="form-control text-dark ps-5 h-58" id="subscription_code" onkeyup="handler_subscription_code(this.value)" name="subscription_code" placeholder="کد اشتراک">
                                <i class="ri-user-line position-absolute top-50 start-0 translate-middle-y fs-20 text-gray-light ps-20"></i>
                            </div>
                        </div>
                    </div>

                </div>

                <hr>

                <div class="row ot-order-area">
                    <div class="col-md-12 ot-tabs-wrap">
                        <div id="menus" class="ot-tabs">

                        </div>
                    </div>

                    <div id="menu_items" class="col-md-4 ot-items">
                    </div>
                    <div id="order_items" class="col-md-8 ot-cart"></div>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn ot-btn-ghost" data-bs-dismiss="modal">بستن</button>
                <button type="button" class="btn ot-btn-primary" id="send_btn" >ثبت</button>
            </div>
        </div>
    </div>
</div>

<script src="{{asset('/assets/js/jquery.min.js')}}"></script>
<script src="{{asset('/assets/js/bootstrap.bundle.min.js')}}"></script>
<script src="{{asset('/assets/js/sweetalert.js')}}"></script>
<script src="{{asset('assets/js/OTdashboard.js')}}?v=3"></script>

</body>
</html>
