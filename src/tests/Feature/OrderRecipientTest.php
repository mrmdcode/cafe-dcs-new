<?php

namespace Tests\Feature;

use App\Enums\OrderStatus;
use App\Models\Company;
use App\Models\Customer;
use App\Models\Order;
use App\Models\User;
use Illuminate\Foundation\Testing\DatabaseTransactions;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Queue;
use Tests\TestCase;

class OrderRecipientTest extends TestCase
{
    use DatabaseTransactions;

    private Company $company;
    private User $user;
    private int $table;
    private int $item;
    private int $otherTable;
    private int $otherItem;

    protected function setUp(): void
    {
        parent::setUp();
        Event::fake();
        Queue::fake();

        $this->company = Company::factory()->create(['active' => true, 'plan_order_taker' => true]);
        $this->user    = User::factory()->create(['company_id' => $this->company->id, 'position' => 'order_recipient']);
        [$this->table, $this->item] = $this->tableAndItem($this->company->id, 85000);

        $other = Company::factory()->create();
        [$this->otherTable, $this->otherItem] = $this->tableAndItem($other->id, 1000);
    }

    private function tableAndItem(int $companyId, int $price, array $item = []): array
    {
        $now     = now();
        $table   = DB::table('tables')->insertGetId(['company_id' => $companyId, 'name' => '1', 'unique_key' => uniqid('t'), 'capacity' => 4, 'created_at' => $now, 'updated_at' => $now]);
        $cat     = DB::table('categories')->insertGetId(['company_id' => $companyId, 'name' => 'c']);
        $printer = DB::table('printers')->insertGetId(['company_id' => $companyId, 'name' => 'p', 'local_address' => '127.0.0.1', 'created_at' => $now, 'updated_at' => $now]);
        $menu    = DB::table('menus')->insertGetId(['company_id' => $companyId, 'name' => 'm', 'created_at' => $now, 'updated_at' => $now]);
        $id      = DB::table('menu_items')->insertGetId($item + ['company_id' => $companyId, 'category_id' => $cat, 'menu_id' => $menu, 'printer_id' => $printer, 'name' => 'espresso', 'price' => $price, 'created_at' => $now, 'updated_at' => $now]);

        return [$table, $id];
    }

    private function orderPayload(array $overrides = []): array
    {
        return $overrides + [
            'customer_name'  => 'Maryam',
            'customer_phone' => '09120001111',
            'tableSelected'  => $this->table,
            'ordersItem'     => [['id' => $this->item, 'qty' => 2, 'description' => 'less sugar']],
        ];
    }

    private function makeOrder(string $status, $createdAt = null): Order
    {
        $order = Order::create([
            'unique_key'         => Order::generateUniqueKey(),
            'table_id'           => $this->table,
            'company_id'         => $this->company->id,
            'order_recipient_id' => $this->user->id,
        ]);
        DB::table('orders')->where('id', $order->id)->update(['status' => $status, 'created_at' => $createdAt ?? now()]);

        return $order->fresh();
    }

    public function test_store_creates_order_with_items_and_current_price(): void
    {
        $this->actingAs($this->user)->postJson('/order_recipient', $this->orderPayload())->assertCreated();

        $order = Order::where('company_id', $this->company->id)->latest('id')->first();
        $this->assertSame($this->table, (int) $order->table_id);
        $this->assertDatabaseHas('item_order', ['order_id' => $order->id, 'menu_item_id' => $this->item, 'qty' => 2, 'per' => 85000, 'description' => 'less sugar']);
    }

    public function test_store_without_table_is_allowed(): void
    {
        $this->actingAs($this->user)->postJson('/order_recipient', $this->orderPayload(['tableSelected' => null]))->assertCreated();
        $this->assertNull(Order::where('company_id', $this->company->id)->latest('id')->value('table_id'));
    }

    public function test_store_rejects_another_companys_table_and_items(): void
    {
        $this->actingAs($this->user)->postJson('/order_recipient', $this->orderPayload(['tableSelected' => $this->otherTable]))
            ->assertStatus(422)->assertJsonValidationErrors('tableSelected');

        $this->actingAs($this->user)->postJson('/order_recipient', $this->orderPayload(['ordersItem' => [['id' => $this->otherItem, 'qty' => 1]]]))
            ->assertStatus(422)->assertJsonValidationErrors('ordersItem.0.id');

        $this->assertSame(0, Order::where('company_id', $this->company->id)->count());
    }

    public function test_store_rejects_empty_order_and_bad_quantity(): void
    {
        $this->actingAs($this->user)->postJson('/order_recipient', $this->orderPayload(['ordersItem' => []]))
            ->assertStatus(422)->assertJsonValidationErrors('ordersItem');

        $this->actingAs($this->user)->postJson('/order_recipient', $this->orderPayload(['ordersItem' => [['id' => $this->item, 'qty' => 0]]]))
            ->assertStatus(422)->assertJsonValidationErrors('ordersItem.0.qty');
    }

    public function test_update_is_limited_to_own_company_and_open_orders(): void
    {
        $order = $this->makeOrder('registration');
        $items = ['ordersItem' => [['id' => $this->item, 'qty' => 3]]];

        $this->actingAs($this->user)->postJson("/order_recipient/update/{$order->id}-{$order->unique_key}", $items)->assertOk();
        $this->assertSame(OrderStatus::Edit, $order->fresh()->status);
        $this->assertDatabaseHas('item_order', ['order_id' => $order->id, 'menu_item_id' => $this->item, 'qty' => 3]);

        // another company's order taker
        $otherCompanyId = DB::table('menu_items')->where('id', $this->otherItem)->value('company_id');
        $stranger = User::factory()->create(['company_id' => $otherCompanyId, 'position' => 'order_recipient']);
        $this->actingAs($stranger)->postJson("/order_recipient/update/{$order->id}-{$order->unique_key}", ['ordersItem' => [['id' => $this->item, 'qty' => 9]]])
            ->assertStatus(422);
        $this->actingAs($stranger)->postJson("/order_recipient/update/{$order->id}-{$order->unique_key}", ['ordersItem' => [['id' => $this->otherItem, 'qty' => 9]]])
            ->assertNotFound();
        $this->assertDatabaseHas('item_order', ['order_id' => $order->id, 'menu_item_id' => $this->item, 'qty' => 3]);

        // paid orders can no longer be edited
        $paid = $this->makeOrder('paid');
        $this->actingAs($this->user)->postJson("/order_recipient/update/{$paid->id}-{$paid->unique_key}", $items)->assertStatus(422);
    }

    public function test_subscription_code_returns_the_requested_customer(): void
    {
        Customer::create(['name' => 'First', 'phone' => '09000000000']);
        $wanted = Customer::create(['name' => 'Wanted', 'phone' => '09121112222']);

        $this->actingAs($this->user)->postJson('/order_recipient/subscription_code', ['subscription_code_value' => $wanted->id])
            ->assertOk()->assertExactJson(['name' => 'Wanted', 'phone' => '09121112222']);
    }

    public function test_old_edited_orders_do_not_keep_a_table_busy(): void
    {
        $this->makeOrder('edit', now()->subHours(5));

        $tables = $this->actingAs($this->user)->getJson('/order_recipient/indexData')->assertOk()->json('tables');
        $this->assertSame([], collect($tables)->firstWhere('id', $this->table)['orders']);

        $this->makeOrder('edit');
        $tables = $this->actingAs($this->user)->getJson('/order_recipient/indexData')->json('tables');
        $this->assertCount(1, collect($tables)->firstWhere('id', $this->table)['orders']);
    }

    public function test_hidden_and_inactive_items_are_not_offered(): void
    {
        $base = (array) DB::table('menu_items')->where('id', $this->item)
            ->select('company_id', 'category_id', 'menu_id', 'printer_id')->first();

        DB::table('menu_items')->insert([
            $base + ['name' => 'inactive', 'price' => 1, 'active' => false, 'show_order_recipient' => true],
            $base + ['name' => 'hidden',   'price' => 1, 'active' => true,  'show_order_recipient' => false],
        ]);

        $menus = $this->actingAs($this->user)->getJson('/order_recipient/indexData')->assertOk()->json('menus');
        $this->assertSame(['espresso'], collect($menus[0]['menu_item'])->pluck('name')->all());
    }
}
