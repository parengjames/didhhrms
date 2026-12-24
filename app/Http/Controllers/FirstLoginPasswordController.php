<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;

class FirstLoginPasswordController extends Controller
{
    // Display the first-login password change page.
    public function edit(): Response
    {
        return Inertia::render('auth/first-login-password');
    }

    // Update the temporary password and remove the first-login restriction.
    public function update(Request $request)
    {
        // Validate the new password.
        $validated = $request->validate([
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        // Update the user's password and clear the temporary password flag.
        $request->user()->forceFill([
            'password' => $validated['password'],
            'must_change_password' => false,
        ])->save();

        // Redirect the user to the HRMS dashboard.
        return Redirect::route('dashboard')
            ->with('success', 'Your password has been changed successfully.');
    }
}