<?php

namespace Tests\Feature;

use App\Http\Middleware\CheckActiveCompanySubscription;
use App\Models\Company;
use App\Models\InvoiceLayout;
use App\Models\Order;
use App\Models\User;
use App\Support\InvoiceLayout as LayoutDefinition;
use Illuminate\Foundation\Testing\DatabaseTransactions;
use Illuminate\Validation\ValidationException;
use Tests\TestCase;

class InvoiceLayoutTest extends TestCase
{
    use DatabaseTransactions;

    private User $manager;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutMiddleware(CheckActiveCompanySubscription::class);

        $company       = Company::factory()->create(['name' => 'کافه تست']);
        $this->manager = User::factory()->create(['company_id' => $company->id, 'position' => 'manager']);
    }

    public function test_default_layout_is_valid_and_stable(): void
    {
        $default = LayoutDefinition::default();

        $this->assertSame(80, $default['paper_width']);
        $this->assertSame($default, LayoutDefinition::normalize($default));
        $this->assertContains('items', array_column($default['blocks'], 'type'));
    }

    public function test_normalize_cleans_untrusted_input(): void
    {
        $layout = LayoutDefinition::normalize([
            'paper_width' => '58',
            'font_family' => 'Comic Sans',            // not allowed -> default
            'padding'     => 999,                     // clamped
            'blocks'      => [
                ['id' => 'a', 'type' => 'text', 'content' => '<b>hi</b>', 'font_size' => 2, 'evil' => 'x', 'width' => 'half'],
                ['id' => 'a', 'type' => 'items', 'columns' => ['qty', 'hack', 'qty']],
            ],
        ]);

        $this->assertSame(58, $layout['paper_width']);
        $this->assertSame('Tahoma', $layout['font_family']);
        $this->assertSame(30, $layout['padding']);

        [$text, $items] = $layout['blocks'];
        $this->assertSame('<b>hi</b>', $text['content']);  // stored as text, escaped when rendered
        $this->assertSame(8, $text['font_size']);
        $this->assertSame('half', $text['width']);
        $this->assertArrayNotHasKey('evil', $text);
        $this->assertSame(['qty'], $items['columns']);
        $this->assertNotSame($text['id'], $items['id']);    // ids made unique
    }

    public function test_unknown_block_type_is_rejected(): void
    {
        $this->expectException(ValidationException::class);
        LayoutDefinition::normalize(['blocks' => [['type' => 'script']]]);
    }

    public function test_designer_page_loads_with_default_layout(): void
    {
        $this->actingAs($this->manager)->get(route('company.invoice_layout'))
            ->assertOk()
            ->assertSee('طراحی فاکتور')
            ->assertSee('INVOICE_DESIGNER', false);
    }

    public function test_manager_can_save_and_reset_layout(): void
    {
        $layout = LayoutDefinition::default();
        $layout['paper_width'] = 58;
        array_unshift($layout['blocks'], ['id' => 'q1', 'type' => 'qr', 'source' => 'custom', 'url' => 'https://example.com']);

        $this->actingAs($this->manager)->postJson(route('company.invoice_layout.save'), ['layout' => $layout])
            ->assertOk()
            ->assertJsonPath('layout.paper_width', 58)
            ->assertJsonPath('layout.blocks.0.type', 'qr');

        $saved = InvoiceLayout::forCompany($this->manager->company_id);
        $this->assertSame(58, $saved['paper_width']);
        $this->assertSame('https://example.com', $saved['blocks'][0]['url']);

        $this->actingAs($this->manager)->postJson(route('company.invoice_layout.reset'))->assertOk();
        $this->assertSame(LayoutDefinition::default(), InvoiceLayout::forCompany($this->manager->company_id));
    }

    public function test_invalid_layout_is_rejected_with_422(): void
    {
        $this->actingAs($this->manager)->postJson(route('company.invoice_layout.save'), ['layout' => ['blocks' => [['type' => 'nope']]]])
            ->assertStatus(422);
        $this->assertSame(0, InvoiceLayout::where('company_id', $this->manager->company_id)->count());
    }

    public function test_layouts_are_per_company(): void
    {
        $layout = LayoutDefinition::default();
        $layout['paper_width'] = 58;
        $this->actingAs($this->manager)->postJson(route('company.invoice_layout.save'), ['layout' => $layout])->assertOk();

        $other = Company::factory()->create();
        $this->assertSame(80, InvoiceLayout::forCompany($other->id)['paper_width']);
    }

    public function test_order_api_returns_layout_and_company_info(): void
    {
        $order = Order::create([
            'unique_key'         => Order::generateUniqueKey(),
            'company_id'         => $this->manager->company_id,
            'order_recipient_id' => $this->manager->id,
        ]);

        $this->actingAs($this->manager)->getJson("/api/company/orders/{$order->id}")
            ->assertOk()
            ->assertJsonPath('company.name', 'کافه تست')
            ->assertJsonPath('invoice_layout.paper_width', 80)
            ->assertJsonStructure(['invoice_layout' => ['blocks'], 'invoice_assets' => ['logo_url', 'menu_url']]);
    }
}
