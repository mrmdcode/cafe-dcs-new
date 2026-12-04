<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('template_data', function (Blueprint $table) {
            // Organization (brand) color as a hex code, e.g. #6f4e37
            $table->string('brand_color', 7)->nullable()->after('s_5_i');
        });
    }

    public function down(): void
    {
        Schema::table('template_data', function (Blueprint $table) {
            $table->dropColumn('brand_color');
        });
    }
};
