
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
        Schema::create('hr_document_categories', function (Blueprint $table) {
            $table->id();

            // Store a unique HR document category name.
            $table->string('name')->unique();

            // Store an optional category description.
            $table->text('description')->nullable();

            // Track category creation and updates.
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('hr_document_categories');
    }
};
