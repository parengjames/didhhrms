
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Crypt;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Expand government ID columns to accommodate encrypted values.
        Schema::table('employee_government_ids', function (Blueprint $table) {
            $table->text('sss_number')->nullable()->change();
            $table->text('philhealth_number')->nullable()->change();
            $table->text('pagibig_number')->nullable()->change();
            $table->text('tin')->nullable()->change();
        });

        // Encrypt existing government ID values before enabling automatic model encryption.
        DB::table('employee_government_ids')
            ->orderBy('id')
            ->chunkById(100, function ($records) {
                foreach ($records as $record) {
                    $updates = [];

                    foreach ([
                        'sss_number',
                        'philhealth_number',
                        'pagibig_number',
                        'tin',
                    ] as $field) {
                        if ($record->$field !== null && $record->$field !== '') {
                            $updates[$field] = Crypt::encryptString($record->$field);
                        }
                    }

                    if (!empty($updates)) {
                        DB::table('employee_government_ids')
                            ->where('id', $record->id)
                            ->update($updates);
                    }
                }
            });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Restore existing encrypted values to plaintext.
        DB::table('employee_government_ids')
            ->orderBy('id')
            ->chunkById(100, function ($records) {
                foreach ($records as $record) {
                    $updates = [];

                    foreach ([
                        'sss_number',
                        'philhealth_number',
                        'pagibig_number',
                        'tin',
                    ] as $field) {
                        if ($record->$field !== null && $record->$field !== '') {
                            $updates[$field] = Crypt::decryptString($record->$field);
                        }
                    }

                    if (!empty($updates)) {
                        DB::table('employee_government_ids')
                            ->where('id', $record->id)
                            ->update($updates);
                    }
                }
            });

        // Keep TEXT columns to avoid accidentally truncating restored values.
    }
};
