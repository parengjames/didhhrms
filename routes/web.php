<?php

use App\Http\Middleware\EnsureAccountIsActive;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EmployeeController;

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

    Route::get('/employees/{employee}', [EmployeeController::class, 'show'])
    ->name('employees.show');

});

require __DIR__.'/settings.php';
