<?php

namespace Tests\Feature;

use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Session\TokenMismatchException;
use Illuminate\Support\Facades\Route;
use Illuminate\Validation\ValidationException;
use Tests\TestCase;

class ExceptionHandlerTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        // Behave like production: custom error pages instead of the debug page.
        $this->app['env'] = 'production';
        config(['app.debug' => false]);

        Route::get('/_t/model', fn () => throw new ModelNotFoundException());
        Route::get('/_t/authz', fn () => throw new AuthorizationException());
        Route::get('/_t/csrf', fn () => throw new TokenMismatchException());
        Route::get('/_t/abort405', fn () => abort(405));
        Route::get('/_t/boom', fn () => throw new \RuntimeException('secret detail'));
        Route::post('/_t/validate', fn () => throw ValidationException::withMessages(['email' => 'bad']));
    }

    public function test_model_not_found_is_404(): void
    {
        $this->get('/_t/model')->assertStatus(404);
    }

    public function test_authorization_exception_is_403(): void
    {
        $this->get('/_t/authz')->assertStatus(403);
    }

    public function test_csrf_mismatch_is_419(): void
    {
        $this->get('/_t/csrf')->assertStatus(419);
    }

    public function test_http_error_without_view_keeps_status(): void
    {
        $this->get('/_t/abort405')->assertStatus(405);
    }

    public function test_server_error_is_500_without_leaking_details(): void
    {
        $this->get('/_t/boom')->assertStatus(500)->assertDontSee('secret detail');
    }

    public function test_json_requests_get_json_errors(): void
    {
        $this->getJson('/_t/model')->assertStatus(404)->assertJsonStructure(['message']);
        $this->getJson('/_t/boom')->assertStatus(500)->assertJsonMissing(['message' => 'secret detail']);
    }

    public function test_validation_redirects_back_with_errors(): void
    {
        $this->from('/login')->post('/_t/validate')
            ->assertRedirect('/login')
            ->assertSessionHasErrors('email');
    }
}
