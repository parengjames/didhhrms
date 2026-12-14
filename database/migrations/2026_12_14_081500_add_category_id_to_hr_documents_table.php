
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
        Schema::table('hr_documents', function (Blueprint $table) {
            // Add the category relationship to each HR document.
            $table->foreignId('category_id')
                ->nullable()
                ->after('id')
                ->constrained('hr_document_categories')
                ->nullOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('hr_documents', function (Blueprint $table) {
            // Remove the category relationship.
            $table->dropConstrainedForeignId('category_id');
        });
    }
};
