
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    // Create the employee files table.
    public function up(): void
    {
        Schema::create('employee_files', function (Blueprint $table) {
            $table->id();

            $table->foreignId('employee_id')
                ->constrained('employees')
                ->cascadeOnDelete();

            $table->foreignId('uploaded_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->string('document_name', 255);
            $table->string('category', 100);
            $table->text('description')->nullable();

            $table->string('original_name', 255);
            $table->string('file_path', 500);
            $table->string('mime_type', 150);
            $table->unsignedBigInteger('file_size');

            $table->timestamps();

            $table->index(['employee_id', 'category']);
        });
    }

    // Remove the employee files table during rollback.
    public function down(): void
    {
        Schema::dropIfExists('employee_files');
    }
};
