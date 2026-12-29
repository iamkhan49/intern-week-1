<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration {
    public function up(): void {
        Schema::create('inspections', function (Blueprint $table) {
            $table->id();
            $table->foreignId('facility_id')->constrained()->cascadeOnDelete();
            $table->unsignedBigInteger('inspector_id');
            $table->decimal('cleanliness_score',4,1);
            $table->decimal('odor_score',4,1);
            $table->decimal('waste_score',4,1);
            $table->text('notes')->nullable();
            $table->timestamp('inspected_at')->nullable();
            $table->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('inspections'); }
};
