<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration {
    public function up(): void {
        Schema::create('complaints', function (Blueprint $table) {
            $table->id();
            $table->foreignId('facility_id')->constrained()->cascadeOnDelete();
            $table->unsignedBigInteger('reported_by')->nullable();
            $table->string('category'); $table->text('description');
            $table->enum('priority',['low','medium','high'])->default('medium');
            $table->enum('status',['open','in_progress','resolved'])->default('open');
            $table->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('complaints'); }
};
