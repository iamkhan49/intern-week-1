<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration {
    public function up(): void {
        Schema::create('facilities', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('department_id')->nullable();
            $table->string('name'); $table->string('type'); $table->string('location');
            $table->decimal('cleanliness_score', 4, 1);
            $table->enum('status', ['good','needs_attention','poor'])->default('needs_attention');
            $table->timestamp('last_cleaned_at')->nullable();
            $table->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('facilities'); }
};
