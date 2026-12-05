<?php

namespace Tests\Feature;

use App\Models\Company;
use App\Models\TemplateData;
use App\Models\User;
use Illuminate\Foundation\Testing\DatabaseTransactions;
use Tests\TestCase;

class CafeSiteTest extends TestCase
{
    use DatabaseTransactions;

    private ?string $stubIndex = null;

    protected function setUp(): void
    {
        parent::setUp();

        // The real index.html only exists after the frontend build.
        $index = public_path('app/index.html');
        if (! is_file($index)) {
            @mkdir(dirname($index), 0777, true);
            file_put_contents($index, '<html><head><title>Reservation panel</title><meta property="og:image" /><meta property="og:title" /><meta property="og:description" /></head><body><div id="root"></div></body></html>');
            $this->stubIndex = $index;
        }
    }

    protected function tearDown(): void
    {
        if ($this->stubIndex) {
            @unlink($this->stubIndex);
            @rmdir(dirname($this->stubIndex));
        }
        parent::tearDown();
    }

    private function cafe(array $attributes = []): Company
    {
        return Company::factory()->create($attributes + ['username' => 'kafar', 'name' => 'کافه <نمونه>', 'active' => true, 'plan_menu' => true]);
    }

    public function test_cafe_pages_serve_the_react_app_with_cafe_meta(): void
    {
        $this->cafe();

        foreach (['/kafar', '/kafar/menu', '/kafar/about-us', '/kafar/booking-cafe'] as $path) {
            $this->get($path)
                ->assertOk()
                ->assertSee('<div id="root"></div>', false)
                ->assertSee('<title>کافه &lt;نمونه&gt;</title>', false)          // escaped
                ->assertSee('<meta property="og:title" content="کافه &lt;نمونه&gt;" />', false);
        }
    }

    public function test_unknown_inactive_or_menuless_cafe_is_404(): void
    {
        $this->cafe(['username' => 'off', 'active' => false]);
        $this->cafe(['username' => 'nomenu', 'plan_menu' => false]);

        $this->get('/nobody')->assertNotFound();
        $this->get('/off/menu')->assertNotFound();
        $this->get('/nomenu')->assertNotFound();
    }

    public function test_unknown_page_under_cafe_is_404(): void
    {
        $this->cafe();
        $this->get('/kafar/secret')->assertNotFound();
    }

    public function test_app_routes_are_not_shadowed(): void
    {
        $this->cafe(['username' => 'login']); // legacy data: must not hijack /login

        $this->get('/login')->assertOk()->assertDontSee('<div id="root"></div>', false);
        $this->get('/')->assertOk()->assertDontSee('<div id="root"></div>', false);
    }

    public function test_invoice_menu_url_defaults_to_cafe_site(): void
    {
        if (env('MENU_URL')) {
            $this->markTestSkipped('MENU_URL is set in this environment.');
        }

        $this->assertSame(rtrim(env('APP_URL'), '/') . '/{username}/menu', config('app.menu_url'));
        $this->assertStringEndsWith('/kafar/menu', \App\Support\InvoiceAssets::forCompany($this->cafe())['menu_url']);
    }

    public function test_admin_cannot_create_cafe_with_reserved_or_invalid_username(): void
    {
        $admin = User::factory()->create();
        \Spatie\Permission\Models\Role::findOrCreate('admin');
        $admin->assignRole('admin');
        $this->cafe();

        foreach (['login' => 'not_in', 'kafar' => 'unique', 'bad name' => 'regex'] as $username => $_) {
            $this->actingAs($admin)->from(route('companies.index'))
                ->post(route('companies.store'), ['username' => $username])
                ->assertSessionHasErrors('username');
        }
    }
}
