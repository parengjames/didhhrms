
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    // Update compensation fields and prepare bank details for encryption.
    public function up(): void
    {
        // Add the four fixed allowance fields to employee compensations.
        Schema::table('employee_compensations', function (Blueprint $table) {
            $table->decimal('rice_allowance', 12, 2)->nullable();
            $table->decimal('transpo_allowance', 12, 2)->nullable();
            $table->decimal('meal_allowance', 12, 2)->nullable();
            $table->decimal('de_minimis_allowance', 12, 2)->nullable();

            $table->unsignedBigInteger('salary_type_id')->nullable()->change();
            $table->date('effective_from')->nullable()->change();
        });

        // Make bank details optional and expand the account number column for encryption.
        Schema::table('employee_bank_accounts', function (Blueprint $table) {
            $table->string('bank_name', 150)->nullable()->change();
            $table->text('bank_account_number')->nullable()->change();
            $table->string('bank_account_status', 20)->default('active')->nullable()->change();
        });
    }

    // Reverse the schema changes made by this migration.
    public function down(): void
    {
        // Remove the fixed allowance fields and restore compensation constraints.
        Schema::table('employee_compensations', function (Blueprint $table) {
            $table->dropColumn([
                'rice_allowance',
                'transpo_allowance',
                'meal_allowance',
                'de_minimis_allowance',
            ]);

            $table->unsignedBigInteger('salary_type_id')->nullable(false)->change();
            $table->date('effective_from')->nullable(false)->change();
        });

        // Restore the original bank detail column definitions.
        Schema::table('employee_bank_accounts', function (Blueprint $table) {
            $table->string('bank_name', 150)->nullable(false)->change();
            $table->string('bank_account_number', 100)->nullable(false)->change();
            $table->string('bank_account_status', 20)->default('active')->nullable(false)->change();
        });
    }
};
