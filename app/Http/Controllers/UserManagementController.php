<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Auth;
// Import the Employee model for employee ID verification.
use App\Models\Employee;
// Import secure password generation utilities.
use Illuminate\Support\Str;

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
            // Provide only the roles the logged-in administrator can assign.
            'roles' => Auth::user()->role === User::ROLE_SUPERADMIN
                ? [
                    User::ROLE_HR_ADMIN,
                    User::ROLE_HR_STAFF,
                    User::ROLE_EMPLOYEE,
                ]
                : [
                    User::ROLE_HR_STAFF,
                    User::ROLE_EMPLOYEE,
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

    // Create a user account linked to an existing employee record.
    public function store(Request $request)
    {
        // Only Superadmin and HR Admin can create accounts.
        abort_unless(
            in_array(Auth::user()->role, [
                User::ROLE_SUPERADMIN,
                User::ROLE_HR_ADMIN,
            ]),
            403
        );

        // Define which roles the current administrator can assign.
        $allowedRoles = Auth::user()->role === User::ROLE_SUPERADMIN
            ? [
                User::ROLE_HR_ADMIN,
                User::ROLE_HR_STAFF,
                User::ROLE_EMPLOYEE,
            ]
            : [
                User::ROLE_HR_STAFF,
                User::ROLE_EMPLOYEE,
            ];

        // Validate the submitted account details.
        $validated = $request->validate([
            'employee_id' => ['required', 'string', 'exists:employees,employee_id'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'role' => ['required', 'string', 'in:' . implode(',', $allowedRoles)],
        ]);

        // Retrieve the existing employee record.
        $employee = \App\Models\Employee::where(
            'employee_id',
            $validated['employee_id']
        )->firstOrFail();

        // Prevent an employee from having multiple user accounts.
        abort_if($employee->user()->exists(), 422, 'This employee already has a user account.');

        // Generate a secure temporary password.
        $temporaryPassword = \Illuminate\Support\Str::random(5);

        // Create the account using the employee's official name.
        $user = User::create([
            'name' => trim(implode(' ', array_filter([
                $employee->first_name,
                $employee->middle_name,
                $employee->last_name,
            ]))),
            'email' => $validated['email'],
            'password' => $temporaryPassword,
            'employee_id' => $employee->id,
        ]);

        // Assign the role, activate the account, and require a password change on first login.
        $user->forceFill([
            'role' => $validated['role'],
            'account_status' => User::STATUS_ACTIVE,
            'approved_by' => Auth::id(),
            'approved_at' => now(),
            'must_change_password' => true,
        ])->save();

        // Return the success message and temporary password through session flash data.
        return redirect()->back()
            ->with('success', 'User account created successfully.')
            ->with('temporary_password', $temporaryPassword);
    }


    // Update the role of an existing user account.
    public function updateRole(Request $request, User $user)
    {
        // Get the currently logged-in administrator.
        $admin = Auth::user();

        // Only Super Admin and HR Admin can change user roles.
        abort_unless(
            in_array($admin->role, [
                User::ROLE_SUPERADMIN,
                User::ROLE_HR_ADMIN,
            ], true),
            403
        );

        // Prevent administrators from changing their own roles.
        abort_unless($user->id !== $admin->id, 403);

        // Protect Super Admin accounts.
        abort_unless(
            $user->role !== User::ROLE_SUPERADMIN,
            403
        );

        // Define the roles each administrator can assign.
        $allowedRoles = $admin->role === User::ROLE_SUPERADMIN
            ? [
                User::ROLE_HR_ADMIN,
                User::ROLE_HR_STAFF,
                User::ROLE_EMPLOYEE,
            ]
            : [
                User::ROLE_HR_STAFF,
                User::ROLE_EMPLOYEE,
            ];

        // Validate the selected role.
        $validated = $request->validate([
            'role' => [
                'required',
                'string',
                'in:' . implode(',', $allowedRoles),
            ],
        ]);

        // Update the user's role.
        $user->forceFill([
            'role' => $validated['role'],
        ])->save();

        // Return a success notification.
        return redirect()->back()->with(
            'success',
            'User role updated successfully.'
        );
    }

    // Reset the password of an existing user account.
    public function resetPassword(User $user)
    {
        // Get the currently logged-in administrator.
        $admin = Auth::user();

        // Only Super Admin and HR Admin can reset passwords.
        abort_unless(
            in_array($admin->role, [
                User::ROLE_SUPERADMIN,
                User::ROLE_HR_ADMIN,
            ], true),
            403
        );

        // Prevent administrators from resetting their own password here.
        abort_unless($user->id !== $admin->id, 403);

        // Protect Super Admin accounts.
        abort_unless(
            $user->role !== User::ROLE_SUPERADMIN,
            403
        );

        // Generate a secure temporary password.
        $temporaryPassword = Str::random(8);

        // Update the password and require a change on next login.
        $user->forceFill([
            'password' => $temporaryPassword,
            'must_change_password' => true,
        ])->save();

        // Return the temporary password through flash data.
        return redirect()->back()
            ->with('success', 'Temporary password generated successfully.')
            ->with('temporary_password', $temporaryPassword);
    }


    // Look up an existing employee using the official Employee ID.
    public function lookupEmployee(Request $request)
    {
        // Only Superadmin and HR Admin can look up employees for account creation.
        abort_unless(
            in_array(Auth::user()->role, [
                User::ROLE_SUPERADMIN,
                User::ROLE_HR_ADMIN,
            ]),
            403
        );

        // Validate the submitted Employee ID.
        $validated = $request->validate([
            'employee_id' => ['required', 'string'],
        ]);

        // Find the matching employee record.
        $employee = Employee::where(
            'employee_id',
            $validated['employee_id']
        )->first();

        // Return an error if the Employee ID does not exist.
        if (! $employee) {
            return response()->json([
                'message' => 'Employee ID not found.',
            ], 404);
        }

        // Prevent linking an employee who already has an account.
        if ($employee->user()->exists()) {
            return response()->json([
                'message' => 'This employee already has a user account.',
            ], 422);
        }

        // Return the official employee details.
        return response()->json([
            'employee' => [
                'id' => $employee->id,
                'employee_id' => $employee->employee_id,
                'first_name' => $employee->first_name,
                'middle_name' => $employee->middle_name,
                'last_name' => $employee->last_name,
            ],
        ]);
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
