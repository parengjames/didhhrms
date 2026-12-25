<?php

use App\Http\Middleware\EnsureAccountIsActive;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\EmploymentRecordController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\DivisionController;
use App\Http\Controllers\PositionController;
use App\Http\Controllers\JobLevelController;
use App\Http\Controllers\ShiftScheduleController;
use App\Http\Controllers\EmploymentStatusController;
use App\Http\Controllers\EmployeeStatusController;
use App\Http\Controllers\TaxStatusController;
use App\Http\Controllers\SalaryTypeController;
use App\Http\Controllers\EmployeeFileController;
use App\Http\Controllers\HrDocumentController;
use App\Http\Controllers\HrDocumentCategoryController;
use App\Http\Controllers\UserManagementController;
use App\Http\Controllers\FirstLoginPasswordController;

Route::inertia('/', 'welcome')->name('home');

// Require first-login password changes across authenticated HRMS routes.
Route::middleware([
    'auth',
    'verified',
    'password.change.required',
])->group(function () {

    // First-login password change routes.
    Route::middleware(['password.change.required'])->group(function () {
        Route::get('/first-login/change-password', [
            FirstLoginPasswordController::class,
            'edit',
        ])->name('first-login.password.change');

        Route::post('/first-login/change-password', [
            FirstLoginPasswordController::class,
            'update',
        ])->name('first-login.password.update');
    });

    Route::middleware(['auth', EnsureAccountIsActive::class, 'verified'])->group(function () {
        Route::inertia('dashboard', 'dashboard')->name('dashboard');
    });
    Route::inertia(
        '/account-pending',
        'auth/account-pending'
    )->name('account.pending');

    Route::get('/employees', [EmployeeController::class, 'index'])
        ->name('employees.index');

    Route::get('/employees/create', [EmployeeController::class, 'create'])
        ->name('employees.create');

    Route::post('/employees', [EmployeeController::class, 'store'])
        ->name('employees.store');

    Route::put('/employees/{employee}', [EmployeeController::class, 'update'])
        ->name('employees.update');

    Route::get('/employees/search', [EmployeeController::class, 'search'])
        ->name('employees.search');

    Route::get('/employment-records', [EmploymentRecordController::class, 'index'])
        ->name('employment-records.index');

    Route::get('/employees/{employee}', [EmployeeController::class, 'show'])
        ->name('employees.show');

    Route::post(
        '/employees/{employee}/employment-details',
        [EmployeeController::class, 'saveEmploymentDetails']
    )->name('employees.employment-details.save');

    // Save or update employee Government Benefits information.
    Route::put(
        '/employees/{employee}/government-benefits',
        [EmployeeController::class, 'saveGovernmentBenefits']
    )->name('employees.government-benefits.update');

    // Save or update employee Compensation and Payroll information.
    Route::put(
        '/employees/{employee}/compensation',
        [EmployeeController::class, 'saveCompensation']
    )->name('employees.compensation.update');

    // Employee Files routes.
    Route::post(
        '/employees/{employee}/files',
        [EmployeeFileController::class, 'store']
    )->name('employees.files.store');

    // Open an employee document in the browser.
    Route::get(
        '/employees/{employee}/files/{employeeFile}/view',
        [EmployeeFileController::class, 'view']
    )->name('employees.files.view');

    Route::get(
        '/employees/{employee}/files/{employeeFile}/download',
        [EmployeeFileController::class, 'download']
    )->name('employees.files.download');

    Route::delete(
        '/employees/{employee}/files/{employeeFile}',
        [EmployeeFileController::class, 'destroy']
    )->name('employees.files.destroy');

    // HR Document Management routes.
    Route::get('/hr-documents', [HrDocumentController::class, 'index'])
        ->name('hr-documents.index');

    // Manage HR document categories.
    Route::get('/hr-document-categories', [HrDocumentCategoryController::class, 'index'])
        ->name('hr-document-categories.index');

    Route::post('/hr-document-categories', [HrDocumentCategoryController::class, 'store'])
        ->name('hr-document-categories.store');

    Route::put('/hr-document-categories/{category}', [HrDocumentCategoryController::class, 'update'])
        ->name('hr-document-categories.update');

    Route::delete('/hr-document-categories/{category}', [HrDocumentCategoryController::class, 'destroy'])
        ->name('hr-document-categories.destroy');

    // Upload a new HR document.
    Route::post('/hr-documents', [HrDocumentController::class, 'store'])
        ->name('hr-documents.store');

    // View an HR document securely.
    Route::get('/hr-documents/{document}/view', [HrDocumentController::class, 'view'])
        ->name('hr-documents.view');

    // Download an HR document securely.
    Route::get('/hr-documents/{document}/download', [HrDocumentController::class, 'download'])
        ->name('hr-documents.download');

    // Update HR document employee visibility.
    Route::patch('/hr-documents/{document}/visibility', [HrDocumentController::class, 'updateVisibility'])
        ->name('hr-documents.visibility');

    // Delete an HR document.
    Route::delete('/hr-documents/{document}', [HrDocumentController::class, 'destroy'])
        ->name('hr-documents.destroy');

    // User Management.
    Route::get('/user-management', [UserManagementController::class, 'index'])
        ->name('user-management.index');

    // Approve a pending employee account.
    Route::patch('/user-management/{user}/approve', [UserManagementController::class, 'approve'])
        ->name('user-management.approve');

    // Deactivate an active employee account.
    Route::patch('/user-management/{user}/deactivate', [UserManagementController::class, 'deactivate'])
        ->name('user-management.deactivate');

    // Reactivate an inactive employee account.
    Route::patch('/user-management/{user}/reactivate', [UserManagementController::class, 'reactivate'])
        ->name('user-management.reactivate');

    // Reject a pending employee account.
    Route::patch('/user-management/{user}/reject', [UserManagementController::class, 'reject'])
        ->name('user-management.reject');

    // Change the role assigned to an existing user account.
    Route::patch('/user-management/{user}/role', [UserManagementController::class, 'updateRole'])
        ->name('user-management.role.update');

    // Reset the password of an existing user account.
    Route::post('/user-management/{user}/reset-password', [UserManagementController::class, 'resetPassword'])
        ->name('user-management.password.reset');

    // Permanently delete a user account.
    Route::delete('/user-management/{user}', [UserManagementController::class, 'destroy'])
        ->name('user-management.destroy');

    // Look up an employee using the official Employee ID.
    Route::post('/user-management/lookup-employee', [UserManagementController::class, 'lookupEmployee'])
        ->name('user-management.lookup-employee');

    // Create a new user account.
    Route::post('/user-management', [UserManagementController::class, 'store'])
        ->name('user-management.store');

    Route::middleware([EnsureAccountIsActive::class])->group(function () {
        Route::inertia('/configurations', 'configurations/Index')
            ->name('configurations.index');

        // Department Configuration
        Route::get('/configurations/departments', [DepartmentController::class, 'index'])
            ->name('configurations.departments.index');

        Route::post('/configurations/departments', [DepartmentController::class, 'store'])
            ->name('configurations.departments.store');

        Route::put('/configurations/departments/{department}', [DepartmentController::class, 'update'])
            ->name('configurations.departments.update');

        Route::delete('/configurations/departments/{department}', [DepartmentController::class, 'destroy'])
            ->name('configurations.departments.destroy');

        // Division Management
        Route::get('/configurations/divisions', [DivisionController::class, 'index'])
            ->name('configurations.divisions.index');

        Route::post('/configurations/divisions', [DivisionController::class, 'store'])
            ->name('configurations.divisions.store');

        Route::put('/configurations/divisions/{division}', [DivisionController::class, 'update'])
            ->name('configurations.divisions.update');

        Route::delete('/configurations/divisions/{division}', [DivisionController::class, 'destroy'])
            ->name('configurations.divisions.destroy');

        // Position Management
        Route::get('/configurations/positions', [PositionController::class, 'index'])
            ->name('configurations.positions.index');

        Route::post('/configurations/positions', [PositionController::class, 'store'])
            ->name('configurations.positions.store');

        Route::put('/configurations/positions/{position}', [PositionController::class, 'update'])
            ->name('configurations.positions.update');

        Route::delete('/configurations/positions/{position}', [PositionController::class, 'destroy'])
            ->name('configurations.positions.destroy');

        // Job Level Management
        Route::get('/configurations/job-levels', [JobLevelController::class, 'index'])
            ->name('configurations.job-levels.index');

        Route::post('/configurations/job-levels', [JobLevelController::class, 'store'])
            ->name('configurations.job-levels.store');

        Route::put('/configurations/job-levels/{jobLevel}', [JobLevelController::class, 'update'])
            ->name('configurations.job-levels.update');

        Route::delete('/configurations/job-levels/{jobLevel}', [JobLevelController::class, 'destroy'])
            ->name('configurations.job-levels.destroy');

        // Shift Schedule Management
        Route::get('/configurations/shift-schedules', [ShiftScheduleController::class, 'index'])
            ->name('configurations.shift-schedules.index');

        Route::post('/configurations/shift-schedules', [ShiftScheduleController::class, 'store'])
            ->name('configurations.shift-schedules.store');

        Route::put('/configurations/shift-schedules/{shiftSchedule}', [ShiftScheduleController::class, 'update'])
            ->name('configurations.shift-schedules.update');

        Route::delete('/configurations/shift-schedules/{shiftSchedule}', [ShiftScheduleController::class, 'destroy'])
            ->name('configurations.shift-schedules.destroy');

        // Employment Status Management
        Route::get(
            '/configurations/employment-statuses',
            [EmploymentStatusController::class, 'index']
        )->name('configurations.employment-statuses.index');

        Route::post(
            '/configurations/employment-statuses',
            [EmploymentStatusController::class, 'store']
        )->name('configurations.employment-statuses.store');

        Route::put(
            '/configurations/employment-statuses/{employmentStatus}',
            [EmploymentStatusController::class, 'update']
        )->name('configurations.employment-statuses.update');

        Route::delete(
            '/configurations/employment-statuses/{employmentStatus}',
            [EmploymentStatusController::class, 'destroy']
        )->name('configurations.employment-statuses.destroy');

        // Employee Status Management
        Route::get(
            '/configurations/employee-statuses',
            [EmployeeStatusController::class, 'index']
        )->name('configurations.employee-statuses.index');

        Route::post(
            '/configurations/employee-statuses',
            [EmployeeStatusController::class, 'store']
        )->name('configurations.employee-statuses.store');

        Route::put(
            '/configurations/employee-statuses/{employeeStatus}',
            [EmployeeStatusController::class, 'update']
        )->name('configurations.employee-statuses.update');

        Route::delete(
            '/configurations/employee-statuses/{employeeStatus}',
            [EmployeeStatusController::class, 'destroy']
        )->name('configurations.employee-statuses.destroy');

        // Tax Status Management
        Route::get('/configurations/tax-statuses', [TaxStatusController::class, 'index'])
            ->name('configurations.tax-statuses.index');

        Route::post('/configurations/tax-statuses', [TaxStatusController::class, 'store'])
            ->name('configurations.tax-statuses.store');

        Route::put('/configurations/tax-statuses/{taxStatus}', [TaxStatusController::class, 'update'])
            ->name('configurations.tax-statuses.update');

        Route::delete('/configurations/tax-statuses/{taxStatus}', [TaxStatusController::class, 'destroy'])
            ->name('configurations.tax-statuses.destroy');

        // Salary Type Management
        Route::get('/configurations/salary-types', [SalaryTypeController::class, 'index'])
            ->name('configurations.salary-types.index');

        Route::post('/configurations/salary-types', [SalaryTypeController::class, 'store'])
            ->name('configurations.salary-types.store');

        Route::put('/configurations/salary-types/{salaryType}', [SalaryTypeController::class, 'update'])
            ->name('configurations.salary-types.update');

        Route::delete('/configurations/salary-types/{salaryType}', [SalaryTypeController::class, 'destroy'])
            ->name('configurations.salary-types.destroy');
    });
});

require __DIR__ . '/settings.php';
