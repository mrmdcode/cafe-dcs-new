<?php

namespace Tests\Feature;

use App\Models\Company;
use App\Models\User;
use Illuminate\Foundation\Testing\DatabaseTransactions;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class LoginTest extends TestCase
{
    use DatabaseTransactions;

    private function user(array $attributes = []): User
    {
        return User::factory()->create($attributes + [
            'company_id' => Company::factory()->create(['active' => true])->id,
            'position' => 'cashier', 'password' => Hash::make('secret123'),
        ]);
    }

    public function test_login_page_renders(): void
    {
        $this->get('/login')->assertOk()->assertSee('ورود به پنل')->assertDontSee('ورود از طریق گوگل');
    }

    public function test_public_registration_is_closed(): void
    {
        $this->get('/register')->assertNotFound();
        $this->post('/register', ['name' => 'x', 'email' => 'x@example.com', 'password' => 'secret123', 'password_confirmation' => 'secret123'])
            ->assertStatus(405);
        $this->assertDatabaseMissing('users', ['email' => 'x@example.com']);
    }

    public function test_active_employee_can_log_in(): void
    {
        $user = $this->user(['work_status' => 'contract']);
        $this->post('/login', ['email' => $user->email, 'password' => 'secret123'])->assertRedirect('/home');
        $this->assertAuthenticatedAs($user);
    }

    public function test_suspended_or_dismissed_employee_cannot_log_in(): void
    {
        foreach (['suspension', 'dismissal'] as $status) {
            $user = $this->user(['work_status' => $status]);
            $this->from('/login')->post('/login', ['email' => $user->email, 'password' => 'secret123'])
                ->assertRedirect('/login')->assertSessionHasErrors('email');
            $this->assertGuest();
        }
    }

    public function test_suspending_signs_out_an_open_session(): void
    {
        $user = $this->user(['work_status' => 'contract']);
        $this->actingAs($user);
        $user->update(['work_status' => 'suspension']);

        $this->get('/home')->assertRedirect(route('login'));
        $this->assertGuest();
    }
}
