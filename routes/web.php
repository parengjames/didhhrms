<?php

use App\Http\Middleware\EnsureAccountIsActive;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\EmploymentRecordController;
use App\Http\Controllers\DepartmentController;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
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

    Route::get('/employment-records', [EmploymentRecordController::class, 'index'])
        ->name('employment-records.index');

    Route::get('/employees/{employee}', [EmployeeController::class, 'show'])
        ->name('employees.show');

    Route::post(
        '/employees/{employee}/employment-details',
        [EmployeeController::class, 'saveEmploymentDetails']
    )->name('employees.employment-details.save');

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
    });
});

require __DIR__ . '/settings.php';
