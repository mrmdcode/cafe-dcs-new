<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <title>ورود | Digital Coffee</title>
    <link rel="stylesheet" href="{{ asset('assets/css/remixicon.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/css/style.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/css/auth.css') }}?v=1">
    <link rel="icon" type="image/png" href="{{ asset('assets/images/favicon.png') }}">
</head>
<body class="auth-page">

<main class="auth-shell">
    {{-- brand side --}}
    <section class="auth-brand" aria-hidden="true">
        <div class="auth-brand__glow"></div>
        <div class="auth-brand__top">
            <img src="{{ asset('img/logo.png') }}" alt="" class="auth-brand__logo">
        </div>
        <div class="auth-brand__body">
            <span class="auth-brand__icon"><i class="ri-cup-line"></i></span>
            <h1>مدیریت کافه، ساده و یکجا</h1>
            <p>سفارش‌ها، صندوق، پرسنل، منوی آنلاین و فاکتور؛ همه در یک پنل.</p>
            <ul class="auth-brand__features">
                <li><i class="ri-flashlight-line"></i> ثبت سفارش سریع سر میز</li>
                <li><i class="ri-printer-line"></i> چاپ فاکتور با طرح دلخواه</li>
                <li><i class="ri-bar-chart-2-line"></i> گزارش مالی لحظه‌ای</li>
            </ul>
        </div>
        <div class="auth-brand__foot" dir="ltr">© Digital Coffee</div>
    </section>

    {{-- form side --}}
    <section class="auth-form-side">
        <form method="post" action="{{ route('login') }}" class="auth-card" id="login-form" novalidate>
            @csrf
            <img src="{{ asset('img/logo.png') }}" alt="Digital Coffee" class="auth-card__logo d-lg-none">

            <h2 class="auth-card__title">خوش آمدید 👋</h2>
            <p class="auth-card__subtitle">برای ورود به پنل، ایمیل و رمز عبور خود را وارد کنید.</p>

            @if ($errors->any())
                <div class="auth-alert" role="alert">
                    <i class="ri-error-warning-line"></i>
                    <div>
                        @foreach ($errors->unique() as $message)
                            <div>{{ $message }}</div>
                        @endforeach
                    </div>
                </div>
            @endif
            @if (session('status'))
                <div class="auth-alert auth-alert--ok" role="status">
                    <i class="ri-checkbox-circle-line"></i>
                    <div>{{ session('status') }}</div>
                </div>
            @endif

            <label class="auth-label" for="email">ایمیل</label>
            <div class="auth-field @error('email') is-invalid @enderror">
                <i class="ri-mail-line"></i>
                <input type="email" id="email" name="email" value="{{ old('email') }}" dir="ltr"
                       required autocomplete="username" autofocus placeholder="name@example.com">
            </div>

            <label class="auth-label" for="password">رمز عبور</label>
            <div class="auth-field @error('password') is-invalid @enderror">
                <i class="ri-lock-2-line"></i>
                <input type="password" id="password" name="password" dir="ltr" required
                       autocomplete="current-password" placeholder="••••••••">
                <button type="button" class="auth-field__toggle" id="toggle-password" aria-label="نمایش رمز عبور">
                    <i class="ri-eye-off-line"></i>
                </button>
            </div>
            <div class="auth-caps" id="caps-warning" hidden><i class="ri-keyboard-line"></i> Caps Lock روشن است</div>

            <div class="auth-row">
                <label class="auth-check" for="remember">
                    <input type="checkbox" name="remember" id="remember" {{ old('remember') ? 'checked' : '' }}>
                    <span>مرا به خاطر بسپار</span>
                </label>
                @if (Route::has('password.request'))
                    <a href="{{ route('password.request') }}" class="auth-link">رمز عبور را فراموش کرده‌اید؟</a>
                @endif
            </div>

            <button type="submit" class="auth-submit" id="login-submit">
                <span class="auth-submit__text">ورود به پنل</span>
                <span class="auth-submit__spinner" aria-hidden="true"></span>
            </button>

            <p class="auth-help">حساب کاربری پرسنل را مدیر کافه می‌سازد. اگر رمز خود را ندارید، از مدیر کافه بخواهید.</p>
        </form>
    </section>
</main>

<script>
    (function () {
        var form = document.getElementById('login-form');
        var pass = document.getElementById('password');
        var toggle = document.getElementById('toggle-password');
        var caps = document.getElementById('caps-warning');
        var submit = document.getElementById('login-submit');

        toggle.addEventListener('click', function () {
            var show = pass.type === 'password';
            pass.type = show ? 'text' : 'password';
            toggle.querySelector('i').className = show ? 'ri-eye-line' : 'ri-eye-off-line';
            toggle.setAttribute('aria-label', show ? 'پنهان کردن رمز عبور' : 'نمایش رمز عبور');
            pass.focus();
        });

        ['keydown', 'keyup'].forEach(function (type) {
            pass.addEventListener(type, function (e) {
                if (e.getModifierState) caps.hidden = !e.getModifierState('CapsLock');
            });
        });

        form.addEventListener('submit', function (e) {
            if (!form.checkValidity()) {
                e.preventDefault();
                form.reportValidity();
                return;
            }
            submit.disabled = true;
            submit.classList.add('is-loading');
        });

        // Coming back with the browser's back button must not leave the button stuck.
        window.addEventListener('pageshow', function () {
            submit.disabled = false;
            submit.classList.remove('is-loading');
        });
    })();
</script>
</body>
</html>
