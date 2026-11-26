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
        Schema::table('users', function (Blueprint $table) {

            // User role
            $table->string('role', 30)
                ->default('employee')
                ->index();

            // Account approval status
            $table->string('account_status', 30)
                ->default('active')
                ->index();

            // Who approved the account
            $table->foreignId('approved_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            // Approval date
            $table->timestamp('approved_at')
                ->nullable();

            // Reason if registration is rejected
            $table->text('rejection_reason')
                ->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropConstrainedForeignId('approved_by');

            $table->dropColumn([
                'role',
                'account_status',
                'approved_at',
                'rejection_reason',
            ]);
        });
    }
};
