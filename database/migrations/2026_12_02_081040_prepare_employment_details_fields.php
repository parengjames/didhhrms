
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // 1. Employee Status dropdown options
        Schema::create('employee_statuses', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100)->unique();
            $table->string('status', 20)->default('active');
            $table->timestamps();
        });

        // 2. Job Level / Rank dropdown options
        Schema::create('job_levels', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100)->unique();
            $table->string('description')->nullable();
            $table->string('status', 20)->default('active');
            $table->timestamps();
        });

        // 3. Add Employee Status to employees
        Schema::table('employees', function (Blueprint $table) {
            $table->foreignId('employee_status_id')
                ->nullable()
                ->after('record_status')
                ->constrained('employee_statuses')
                ->restrictOnDelete();
        });

        // Add default Employee Status options.
        DB::table('employee_statuses')->insert([
            [
                'name' => 'Active',
                'status' => 'active',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Inactive',
                'status' => 'active',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        // Preserve existing employee record statuses.
        $activeId = DB::table('employee_statuses')
            ->where('name', 'Active')
            ->value('id');

        $inactiveId = DB::table('employee_statuses')
            ->where('name', 'Inactive')
            ->value('id');

        DB::table('employees')
            ->where('record_status', 'active')
            ->update(['employee_status_id' => $activeId]);

        DB::table('employees')
            ->where('record_status', 'inactive')
            ->update(['employee_status_id' => $inactiveId]);

        // 4. Add Job Level, Supervisor, and Work Location
        Schema::table('employee_employment_assignments', function (Blueprint $table) {
            $table->foreignId('job_level_id')
                ->nullable()
                ->after('position_id')
                ->constrained('job_levels')
                ->restrictOnDelete();

            $table->string('immediate_supervisor', 255)->nullable();
            $table->string('work_location', 255)->nullable();
        });

        // 5. Allow Employment Details fields to remain empty.
        Schema::table('employee_employments', function (Blueprint $table) {
            $table->date('date_hired')->nullable()->change();
            $table->unsignedBigInteger('employment_status_id')
                ->nullable()
                ->change();
        });

        Schema::table('employee_employment_assignments', function (Blueprint $table) {
            $table->unsignedBigInteger('department_id')
                ->nullable()
                ->change();

            $table->date('effective_from')->nullable()->change();
        });

        // 6. Allow existing Employment Status options to be deactivated.
        Schema::table('employment_statuses', function (Blueprint $table) {
            $table->string('status', 20)
                ->default('active')
                ->after('description');
        });
    }

    public function down(): void
    {
        // Remove new foreign keys and fields.
        Schema::table('employee_employment_assignments', function (Blueprint $table) {
            $table->dropForeign(['job_level_id']);
            $table->dropColumn([
                'job_level_id',
                'immediate_supervisor',
                'work_location',
            ]);
        });

        Schema::table('employees', function (Blueprint $table) {
            $table->dropForeign(['employee_status_id']);
            $table->dropColumn('employee_status_id');
        });

        // Restore original required fields.
        Schema::table('employee_employments', function (Blueprint $table) {
            $table->date('date_hired')->nullable(false)->change();
            $table->unsignedBigInteger('employment_status_id')
                ->nullable(false)
                ->change();
        });

        Schema::table('employee_employment_assignments', function (Blueprint $table) {
            $table->unsignedBigInteger('department_id')
                ->nullable(false)
                ->change();

            $table->date('effective_from')->nullable(false)->change();
        });

        // Remove the new status column.
        Schema::table('employment_statuses', function (Blueprint $table) {
            $table->dropColumn('status');
        });

        Schema::dropIfExists('job_levels');
        Schema::dropIfExists('employee_statuses');
    }
};
