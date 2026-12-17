<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class UserManagementController extends Controller
{
    // Display all user accounts with search and filtering.
    public function index(Request $request): Response
    {
        // Retrieve users with optional search and role filters.
        $users = User::query()
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->search;

                $query->where(function ($query) use ($search) {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->when($request->filled('role'), function ($query) use ($request) {
                $query->where('role', $request->role);
            })
            ->when($request->filled('account_status'), function ($query) use ($request) {
                $query->where('account_status', $request->account_status);
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        // Return user records and available filter values.
        return Inertia::render('user-management/Index', [
            'users' => $users,
            'filters' => $request->only('search', 'role', 'account_status'),
            'roles' => [
                'superadmin',
                'hr_admin',
                'hr_staff',
                'employee',
            ],
            'statuses' => [
                'pending',
                'active',
                'rejected',
                'inactive',
            ],
        ]);
    }
}
