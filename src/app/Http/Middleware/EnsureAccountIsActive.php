<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

/**
 * Signs out staff who were suspended or dismissed while logged in, so the
 * change takes effect on their next request instead of when the session ends.
 */
class EnsureAccountIsActive
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = Auth::guard('web')->user();

        if ($user && method_exists($user, 'isBlocked') && $user->isBlocked()) {
            Auth::guard('web')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            $message = 'حساب کاربری شما غیرفعال شده است. با مدیر کافه تماس بگیرید.';
            if ($request->expectsJson()) {
                return response()->json(['message' => $message], 401);
            }
            return redirect()->route('login')->withErrors(['email' => $message]);
        }

        return $next($request);
    }
}
