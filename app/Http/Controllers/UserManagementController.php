<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Auth;

class UserManagementController extends Controller
{
    // Display all user accounts with search and filtering.
    public function index(Request $request): Response
    {
        // Load the linked employee record to display the official Employee ID.
        $users = User::with('employee')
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

    // Approve a pending employee account.
    public function approve(User $user)
    {
        // Only Superadmin and HR Admin can approve accounts.
        abort_unless(
            in_array(Auth::user()->role, [
                User::ROLE_SUPERADMIN,
                User::ROLE_HR_ADMIN,
            ]),
            403
        );

        // Only pending accounts can be approved.
        abort_unless($user->account_status === User::STATUS_PENDING, 403);

        // Activate the account and record who approved it.
        $user->forceFill([
            'account_status' => User::STATUS_ACTIVE,
            'approved_by' => Auth::id(),
            'approved_at' => now(),
            'rejection_reason' => null,
        ])->save();

        // Return to User Management with a success message.
        return redirect()->back()->with('success', 'Employee account approved successfully.');
    }

    // Deactivate an active employee account.
    public function deactivate(User $user)
    {
        // Only Superadmin and HR Admin can deactivate accounts.
        abort_unless(
            in_array(Auth::user()->role, [
                User::ROLE_SUPERADMIN,
                User::ROLE_HR_ADMIN,
            ]),
            403
        );

        // Only active accounts can be deactivated.
        abort_unless($user->account_status === User::STATUS_ACTIVE, 403);

        // Prevent users from deactivating their own accounts.
        abort_unless($user->id !== Auth::id(), 403);

        // Disable account access.
        $user->forceFill([
            'account_status' => User::STATUS_INACTIVE,
        ])->save();

        // Return with a success message.
        return redirect()->back()->with(
            'success',
            'Employee account deactivated successfully.'
        );
    }

    // Reactivate an inactive employee account.
    public function reactivate(User $user)
    {
        // Only Superadmin and HR Admin can reactivate accounts.
        abort_unless(
            in_array(Auth::user()->role, [
                User::ROLE_SUPERADMIN,
                User::ROLE_HR_ADMIN,
            ]),
            403
        );

        // Only inactive accounts can be reactivated.
        abort_unless($user->account_status === User::STATUS_INACTIVE, 403);

        // Reactivate the account.
        $user->forceFill([
            'account_status' => User::STATUS_ACTIVE,
        ])->save();

        // Return with a success message.
        return redirect()->back()->with(
            'success',
            'Employee account reactivated successfully.'
        );
    }

    // Reject a pending employee account with a recorded reason.
    public function reject(Request $request, User $user)
    {
        // Only Superadmin and HR Admin can reject accounts.
        abort_unless(
            in_array(Auth::user()->role, [
                User::ROLE_SUPERADMIN,
                User::ROLE_HR_ADMIN,
            ]),
            403
        );

        // Only pending accounts can be rejected.
        abort_unless(
            $user->account_status === User::STATUS_PENDING,
            403
        );

        // Validate the rejection reason.
        $validated = $request->validate([
            'rejection_reason' => ['required', 'string', 'max:1000'],
        ]);

        // Save the rejection status and reason.
        $user->forceFill([
            'account_status' => User::STATUS_REJECTED,
            'rejection_reason' => $validated['rejection_reason'],
        ])->save();

        // Return with a success message.
        return redirect()->back()->with(
            'success',
            'Employee account rejected successfully.'
        );
    }
    // Permanently delete a user account.
    public function destroy(User $user)
    {
        // Only Superadmin and HR Admin can delete accounts.
        abort_unless(
            in_array(Auth::user()->role, [
                User::ROLE_SUPERADMIN,
                User::ROLE_HR_ADMIN,
            ]),
            403
        );

        // Prevent administrators from deleting their own accounts.
        abort_unless($user->id !== Auth::id(), 403);

        // Prevent deletion of the primary Superadmin account.
        abort_unless($user->role !== User::ROLE_SUPERADMIN, 403);

        // Permanently delete the user account.
        $user->delete();

        // Return with a success message.
        return redirect()->back()->with(
            'success',
            'User account deleted successfully.'
        );
    }
}
