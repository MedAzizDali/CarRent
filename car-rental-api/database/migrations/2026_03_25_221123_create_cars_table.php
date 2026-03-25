<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('cars', function (Blueprint $table) {
            $table->id();
            $table->string('brand');
            $table->string('model');
            $table->integer('year');
            $table->string('color');
            $table->string('plate_number')->unique();
            $table->enum('category', ['economy', 'standard', 'luxury', 'SUV', 'van']);
            $table->integer('seats');
            $table->enum('transmission', ['auto', 'manual']);
            $table->string('fuel_type');
            $table->decimal('price_per_day', 10, 2);
            $table->text('description')->nullable();
            $table->boolean('is_available')->default(true);
            $table->string('main_image')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cars');
    }
};
