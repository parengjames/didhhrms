<?php

use App\Http\Middleware\EnsureAccountIsActive;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::middleware(['auth', EnsureAccountIsActive::class, 'verified'])->group(function () {
        Route::inertia('dashboard', 'dashboard')->name('dashboard');
    });
    Route::inertia(
        '/account-pending',
        'auth/account-pending'
    )->name('account.pending');

});

require __DIR__.'/settings.php';
