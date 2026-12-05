<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Models\Company;
use Illuminate\Http\Response;

/**
 * Public cafe website (menu, landing, booking): a React app built from
 * /frontend into public/app. Laravel answers /{username}/... with its
 * index.html, after checking the cafe exists, so unknown cafes get a real 404
 * and link previews get the cafe's name and logo without running JavaScript.
 */
class CafeSiteController extends Controller
{
    /** Pages of the React app under /{username}. */
    public const PAGES = ['menu', 'about-us', 'booking-vip', 'booking-cafe'];

    /** First path segments the app itself uses; never valid as a cafe username. */
    public const RESERVED_USERNAMES = [
        'admin', 'api', 'app', 'assets', 'broadcasting', 'cashier', 'company', 'con', 'email', 'home', 'img',
        'login', 'logout', 'order_recipient', 'password', 'payment', 'payments', 'register', 'sanctum',
        'storage', 'subscribe_mail', 'subscription', 'vendor', 'favicon.ico', 'robots.txt', 'index.php',
    ];

    public function show(string $username)
    {
        $company = Company::where('username', $username)
            ->where('active', true)
            ->with('template_data')
            ->first();

        abort_unless($company && $company->plan_menu, 404);

        $index = public_path('app/index.html');
        abort_unless(is_file($index), 503, 'Cafe website is not built. Run the frontend build.');

        return response($this->withMeta(file_get_contents($index), $company))
            ->header('Content-Type', 'text/html; charset=UTF-8')
            ->header('Cache-Control', 'no-cache');
    }

    private function withMeta(string $html, Company $company): string
    {
        $e = fn (?string $value) => e((string) $value);

        $icon = $company->template_data->icon ?? $company->image;
        $image = $icon ? asset('storage/' . preg_replace('#^/?(public/)?#', '', $icon)) : '';
        $description = $company->template_data->address ?? $company->address;

        $html = preg_replace('#<title>.*?</title>#s', '<title>' . $e($company->name) . '</title>', $html, 1);

        return str_replace(
            ['<meta property="og:image" />', '<meta property="og:title" />', '<meta property="og:description" />'],
            [
                '<meta property="og:image" content="' . $e($image) . '" />',
                '<meta property="og:title" content="' . $e($company->name) . '" />',
                '<meta property="og:description" content="' . $e($description) . '" />',
            ],
            $html
        );
    }
}
