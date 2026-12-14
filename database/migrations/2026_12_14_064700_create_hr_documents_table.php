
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
        Schema::create('hr_documents', function (Blueprint $table) {
            $table->id();

            // Store document information.
            $table->string('document_name');
            $table->string('category');
            $table->text('description')->nullable();

            // Store uploaded file information.
            $table->string('original_name');
            $table->string('file_path');
            $table->string('mime_type');
            $table->unsignedBigInteger('file_size');

            // Track the HR user who uploaded the document.
            $table->foreignId('uploaded_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            // Documents are hidden from employees by default.
            $table->boolean('is_visible_to_employees')->default(false);

            // Store creation and update timestamps.
            $table->timestamps();

            // Add indexes for document searching and filtering.
            $table->index('category');
            $table->index('is_visible_to_employees');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('hr_documents');
    }
};
