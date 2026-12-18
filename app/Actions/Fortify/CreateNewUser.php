<?php

namespace App\Actions\Fortify;

use App\Models\Employee;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;
use Laravel\Fortify\Contracts\CreatesNewUsers;

class CreateNewUser implements CreatesNewUsers
{
    // Validate employee details and create a pending linked account.
    public function create(array $input): User
    {
        Validator::make($input, [
            'first_name' => ['required', 'string', 'max:255'],
            'middle_name' => ['nullable', 'string', 'max:255'],
            'last_name' => ['required', 'string', 'max:255'],
            'employee_id' => [
                'required',
                'string',
                Rule::exists('employees', 'employee_id'),
            ],
            'email' => [
                'required',
                'string',
                'email',
                'max:255',
                Rule::unique(User::class),
            ],
            'password' => [
                'required',
                'string',
                'confirmed',
                Password::defaults(),
            ],
        ])->validate();

        // Find the employee using the official Employee ID.
        $employee = Employee::where(
            'employee_id',
            $input['employee_id']
        )->firstOrFail();

        // Prevent an employee from registering multiple accounts.
        if (User::where('employee_id', $employee->id)->exists()) {
            throw ValidationException::withMessages([
                'employee_id' => 'This Employee ID is already linked to an account.',
            ]);
        }

        // Create the account and link it to the employee record.
        return DB::transaction(function () use ($input, $employee) {
            $user = User::create([
                'name' => trim($input['first_name'] . ' ' . $input['last_name']),
                'employee_id' => $employee->id,
                'email' => $input['email'],
                'password' => $input['password'],
            ]);

            // Every public registration remains pending until HR approval.
            $user->forceFill([
                'role' => User::ROLE_EMPLOYEE,
                'account_status' => User::STATUS_PENDING,
            ])->save();

            return $user;
        });
    }
}
