<?php

namespace Tests\Feature;

use App\Http\Middleware\CheckActiveCompanySubscription;
use App\Models\Company;
use App\Models\User;
use Illuminate\Foundation\Testing\DatabaseTransactions;
use Illuminate\Support\Facades\Bus;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class EmployeeManagementTest extends TestCase
{
    use DatabaseTransactions;

    private User $manager;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutMiddleware(CheckActiveCompanySubscription::class);
        Bus::fake();

        $company = Company::factory()->create(['username' => 'kafar']);
        $this->manager = User::factory()->create(['company_id' => $company->id, 'position' => 'manager']);
    }

    private function staff(array $attributes = []): User
    {
        static $n = 0;
        $n++;
        return User::factory()->create($attributes + [
            'company_id' => $this->manager->company_id, 'position' => 'cashier',
            'national_id' => str_pad((string) (5000000000 + $n), 10, '0', STR_PAD_LEFT),
        ]);
    }

    private function payload(array $override = []): array
    {
        return $override + [
            'name' => 'سارا', 'family' => 'احمدی', 'position' => 'cashier', 'work_status' => 'contract',
            'national_id' => '1234567890', 'phone_number' => '۰۹۱۲۱۲۳۴۵۶۷',
        ];
    }

    public function test_page_lists_staff_including_those_without_a_work_status(): void
    {
        $this->staff(['name' => 'بی‌وضعیت', 'work_status' => null]);
        $this->staff(['name' => 'اخراجی', 'work_status' => 'dismissal']);

        $this->actingAs($this->manager)->get(route('company.employee.index'))
            ->assertOk()->assertSee('بی‌وضعیت')->assertDontSee('اخراجی</b>', false);

        $this->actingAs($this->manager)->get(route('company.employee.index', ['dismissed' => 1]))
            ->assertOk()->assertSee('اخراجی');
    }

    public function test_manager_creates_employee_and_sees_credentials_once(): void
    {
        $response = $this->actingAs($this->manager)->post(route('company.employee.store'), $this->payload());

        $response->assertRedirect(route('company.employee.index'))->assertSessionHas('credentials');
        $user = User::where('national_id', '1234567890')->firstOrFail();
        $credentials = session('credentials');

        $this->assertSame($this->manager->company_id, $user->company_id);
        $this->assertSame('09121234567', $user->phone_number);              // Persian digits normalised
        $this->assertSame($credentials['email'], $user->email);
        $this->assertStringStartsWith('kafar.cashier', $user->email);
        $this->assertStringNotContainsString('gmail.com', $user->email);
        $this->assertTrue(Hash::check($credentials['password'], $user->password));
        Bus::assertDispatched(\App\Jobs\SendMessageCreateUserJob::class);
    }

    public function test_generated_emails_are_unique(): void
    {
        $this->actingAs($this->manager)->post(route('company.employee.store'), $this->payload());
        $this->actingAs($this->manager)->post(route('company.employee.store'), $this->payload(['national_id' => '1234567891']));

        $this->assertSame(2, User::where('email', 'like', 'kafar.cashier%')->distinct()->count('email'));
    }

    public function test_invalid_input_is_rejected(): void
    {
        $this->staff(['national_id' => '1111111111']);

        foreach ([
            ['position' => 'manager'],               // cannot create another manager
            ['work_status' => 'dismissal'],
            ['national_id' => '123'],
            ['national_id' => '1111111111'],         // duplicate
            ['phone_number' => '12345'],
            ['name' => ''],
        ] as $bad) {
            $this->actingAs($this->manager)->from(route('company.employee.index'))
                ->post(route('company.employee.store'), $this->payload($bad))
                ->assertSessionHasErrors(array_key_first($bad));
        }
        $this->assertSame(0, User::where('national_id', '1234567890')->count());
    }

    public function test_manager_updates_employee(): void
    {
        $employee = $this->staff(['national_id' => '2222222222']);

        $this->actingAs($this->manager)->put(route('company.employee.update', $employee->id), $this->payload(['national_id' => '2222222222', 'city' => 'شیراز']))
            ->assertRedirect(route('company.employee.index'));

        $this->assertSame('شیراز', $employee->fresh()->city);
    }

    public function test_status_actions_are_post_only_and_scoped_to_company(): void
    {
        $employee = $this->staff();
        $outsider = User::factory()->create(['company_id' => Company::factory()->create()->id, 'position' => 'cashier', 'national_id' => '3333333333']);

        $this->actingAs($this->manager)->get("/company/employee/{$employee->id}/suspension")->assertStatus(405);

        $this->actingAs($this->manager)->post(route('company.employee.suspension', $employee->id))->assertRedirect();
        $this->assertSame('suspension', $employee->fresh()->work_status);

        $this->actingAs($this->manager)->post(route('company.employee.suspension', $outsider->id))->assertNotFound();
        $this->actingAs($this->manager)->post(route('company.employee.suspension', $this->manager->id))->assertNotFound();
        $this->actingAs($this->manager)->put(route('company.employee.update', $outsider->id), $this->payload())->assertNotFound();
    }

    public function test_reset_password_gives_new_working_password(): void
    {
        $employee = $this->staff(['password' => Hash::make('old-password')]);

        $this->actingAs($this->manager)->post(route('company.employee.reset_password', $employee->id))
            ->assertSessionHas('credentials');

        $this->assertTrue(Hash::check(session('credentials')['password'], $employee->fresh()->password));
        $this->assertFalse(Hash::check('old-password', $employee->fresh()->password));
    }
}
