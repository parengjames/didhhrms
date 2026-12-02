
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Remove the existing foreign keys first.
        Schema::table('employee_employment_assignments', function (Blueprint $table) {
            $table->dropForeign('fk_assignments_section');
        });

        Schema::table('sections', function (Blueprint $table) {
            $table->dropForeign('fk_sections_department');
        });

        // Rename Sections table to Divisions.
        Schema::rename('sections', 'divisions');

        // Rename the division name column.
        Schema::table('divisions', function (Blueprint $table) {
            $table->renameColumn('section_name', 'division_name');
        });

        // Rename section_id to division_id.
        Schema::table('employee_employment_assignments', function (Blueprint $table) {
            $table->renameColumn('section_id', 'division_id');
        });

        // Restore foreign keys with the new names.
        Schema::table('divisions', function (Blueprint $table) {
            $table->foreign('department_id', 'fk_divisions_department')
                ->references('id')
                ->on('departments');
        });

        Schema::table('employee_employment_assignments', function (Blueprint $table) {
            $table->foreign('division_id', 'fk_assignments_division')
                ->references('id')
                ->on('divisions');
        });
    }

    public function down(): void
    {
        // Remove the renamed foreign keys.
        Schema::table('employee_employment_assignments', function (Blueprint $table) {
            $table->dropForeign('fk_assignments_division');
        });

        Schema::table('divisions', function (Blueprint $table) {
            $table->dropForeign('fk_divisions_department');
        });

        // Restore the original table and column names.
        Schema::rename('divisions', 'sections');

        Schema::table('sections', function (Blueprint $table) {
            $table->renameColumn('division_name', 'section_name');
        });

        Schema::table('employee_employment_assignments', function (Blueprint $table) {
            $table->renameColumn('division_id', 'section_id');
        });

        // Restore the original foreign keys.
        Schema::table('sections', function (Blueprint $table) {
            $table->foreign('department_id', 'fk_sections_department')
                ->references('id')
                ->on('departments');
        });

        Schema::table('employee_employment_assignments', function (Blueprint $table) {
            $table->foreign('section_id', 'fk_assignments_section')
                ->references('id')
                ->on('sections');
        });
    }
};
