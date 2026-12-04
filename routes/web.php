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
    });
});

require __DIR__ . '/settings.php';
