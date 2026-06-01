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
        Schema::create('orders', function (Blueprint $table) {
           $table->id();
           $table->foreignId('user_id')->constrained()->onDelete('cascade');
           $table->string('designation');
           $table->string('address');
           $table->integer('quantity');
           $table->decimal('montant', 10, 2);
           $table->decimal('total_ht', 10, 2);
           $table->decimal('tva', 10, 2);
           $table->decimal('total_ttc', 10, 2);
           $table->enum('status', ['en attente', 'confirmée', 'livrée', 'annulée'])
                   ->default('en attente');
           $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
