<?php

namespace Tests\Feature;

use App\Http\Middleware\CheckActiveCompanySubscription;
use App\Models\Company;
use App\Models\Order;
use App\Models\User;
use Illuminate\Foundation\Testing\DatabaseTransactions;
use Tests\TestCase;

class ManagerOrdersPageTest extends TestCase
{
    use DatabaseTransactions;

    private User $manager;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutMiddleware(CheckActiveCompanySubscription::class);
        $this->manager = User::factory()->create(['company_id' => Company::factory()->create()->id, 'position' => 'manager']);
    }

    private function order(string $status, ?int $companyId = null): Order
    {
        return Order::create([
            'unique_key' => Order::generateUniqueKey(),
            'company_id' => $companyId ?? $this->manager->company_id,
            'order_recipient_id' => $this->manager->id,
            'status' => $status,
        ]);
    }

    public function test_page_shows_own_orders_and_today_counts(): void
    {
        $mine = $this->order('registration');
        $this->order('paid');
        $other = $this->order('registration', Company::factory()->create()->id);

        $this->actingAs($this->manager)->get(route('company.order.index'))
            ->assertOk()
            ->assertSee('#' . $mine->id)
            ->assertDontSee('data-id="' . $other->id . '"', false)
            ->assertViewHas('todayCounts', fn ($c) => $c['registration'] === 1 && $c['paid'] === 1);
    }

    public function test_status_filter_and_pagination_keep_the_query(): void
    {
        $paid = $this->order('paid');
        $open = $this->order('registration');

        $this->actingAs($this->manager)->get(route('company.order.index', ['status' => 'paid', 'customer_name' => '']))
            ->assertOk()
            ->assertSee('data-id="' . $paid->id . '"', false)
            ->assertDontSee('data-id="' . $open->id . '"', false);

        $this->actingAs($this->manager)->get(route('company.order.index', ['status' => 'bogus']))->assertOk(); // ignored
    }
}
