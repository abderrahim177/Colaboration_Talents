
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('freelancer_profiles', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('professional_title');
            $table->string('portfolio')->nullable();
            $table->text('description');
            // JSON columns
            $table->json('skills')->nullable();
            $table->json('services')->nullable();

            $table->string('experience_level')->default('Intermediate');
            $table->decimal('hourly_rate', 10, 2)->nullable();
            $table->boolean('availability')->default(true);
            $table->foreignId('user_id')
                  ->constrained('users')
                  ->cascadeOnDelete();

            $table->timestamps();

            $table->unique('user_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('freelancer_profiles');
    }
};
