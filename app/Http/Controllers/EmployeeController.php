<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
// Import compensation-related models.
use App\Models\SalaryType;
use App\Models\TaxStatus;

class EmployeeController extends Controller
{
    // Display a listing of employees with search, sorting, and pagination.
    public function index(Request $request): Response
    {
        $allowedSortColumns = [
            'employee_id',
            'employee_name',
            'email',
            'gender',
            'status',
        ];

        $sortBy = $request->query('sort', 'employee_id');
        $sortDirection = $request->query('direction', 'asc');
        $search = trim((string) $request->query('search', ''));

        if (!in_array($sortBy, $allowedSortColumns, true)) {
            $sortBy = 'employee_id';
        }

        if (!in_array($sortDirection, ['asc', 'desc'], true)) {
            $sortDirection = 'asc';
        }

        $employees = Employee::query()
            ->with([
                'gender',
                'civilStatus',
                'nationality',
                'employments.employmentStatus',
            ])
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($subQuery) use ($search) {
                    $subQuery
                        ->where('employee_id', 'like', "%{$search}%")
                        ->orWhere('first_name', 'like', "%{$search}%")
                        ->orWhere('middle_name', 'like', "%{$search}%")
                        ->orWhere('last_name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhereHas('gender', function ($genderQuery) use ($search) {
                            $genderQuery->where('name', 'like', "%{$search}%");
                        });
                });
            });

        // Apply sorting
        switch ($sortBy) {
            case 'employee_name':
                $employees
                    ->orderBy('last_name', $sortDirection)
                    ->orderBy('first_name', $sortDirection);
                break;

            case 'gender':
                $employees->orderBy(
                    \App\Models\Gender::select('name')
                        ->whereColumn('genders.id', 'employees.gender_id'),
                    $sortDirection
                );
                break;

            case 'status':
                $employees->orderBy('record_status', $sortDirection);
                break;

            default:
                $employees->orderBy($sortBy, $sortDirection);
                break;
        }

        $employees = $employees
            ->orderBy('id', 'asc')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('employees/Index', [
            'employees' => $employees,
            'sort' => $sortBy,
            'direction' => $sortDirection,
            'search' => $search,
        ]);
    }


    //Display the employee creation form
    public function create(): Response
    {
        return Inertia::render('employees/Create', [
            'genders' => \App\Models\Gender::orderBy('name')->get(['id', 'name']),
            'civilStatuses' => \App\Models\CivilStatus::orderBy('name')->get(['id', 'name']),
            'nationalities' => \App\Models\Nationality::orderBy('name')->get(['id', 'name']),
        ]);
    }

    // Store a newly created employee in the database....
    public function store(Request $request): RedirectResponse
    {
        // Validate employee and address information.
        $validated = $request->validate([
            'employee_id' => ['required', 'string', 'max:50', 'unique:employees,employee_id'],
            'first_name' => ['required', 'string', 'max:100'],
            'middle_name' => ['nullable', 'string', 'max:100'],
            'last_name' => ['required', 'string', 'max:100'],
            'gender_id' => ['required', 'exists:genders,id'],
            'civil_status_id' => ['required', 'exists:civil_statuses,id'],
            'date_of_birth' => ['required', 'date', 'before:today'],
            'place_of_birth' => ['required', 'string', 'max:255'],
            'nationality_id' => ['required', 'exists:nationalities,id'],
            'religion' => ['nullable', 'string', 'max:100'],
            'contact_number' => ['required', 'string', 'max:30'],
            'email' => ['nullable', 'email', 'max:255'],
            'picture' => ['nullable', 'image', 'mimes:jpg,jpeg,png', 'max:2048'],

            // Emergency Contact
            'emergency_contact.name' => ['nullable', 'string', 'max:150'],
            'emergency_contact.contact_number' => ['nullable', 'string', 'max:30'],
            'emergency_contact.address' => ['nullable', 'string'],
            'emergency_contact.relationship' => ['nullable', 'string', 'max:100'],

            // Current Address
            'current_address.address_line' => ['required', 'string', 'max:255'],
            'current_address.barangay' => ['required', 'string', 'max:100'],
            'current_address.city_municipality' => ['required', 'string', 'max:100'],
            'current_address.province' => ['required', 'string', 'max:100'],
            'current_address.postal_code' => ['nullable', 'string', 'max:10'],

            // Permanent Address
            'permanent_address.address_line' => ['required', 'string', 'max:255'],
            'permanent_address.barangay' => ['required', 'string', 'max:100'],
            'permanent_address.city_municipality' => ['required', 'string', 'max:100'],
            'permanent_address.province' => ['required', 'string', 'max:100'],
            'permanent_address.postal_code' => ['nullable', 'string', 'max:10'],
        ]);

        if ($request->hasFile('picture')) {
            // Save employee profile pictures directly to the public storage folder.
            $picture = $request->file('picture');
            $pictureName = uniqid('employee_', true) . '.' . $picture->extension();

            $picture->move(public_path('storage/employees'), $pictureName);

            $validated['picture'] = 'employees/' . $pictureName;
        }
        // Extract address information from the validated data.
        $currentAddress = $validated['current_address'];
        $permanentAddress = $validated['permanent_address'];
        $emergencyContact = $validated['emergency_contact'] ?? [];

        unset(
            $validated['current_address'],
            $validated['permanent_address'],
            $validated['emergency_contact']
        );
        // Use a database transaction to ensure data integrity when creating the employee and their related records.
        DB::transaction(function () use (
            $validated,
            $currentAddress,
            $permanentAddress,
            $emergencyContact
        ) {
            // Create employee
            $employee = Employee::create($validated);

            // Save current address
            $employee->addresses()->create([
                ...$currentAddress,
                'address_type' => 'current',
            ]);

            // Save permanent address
            $employee->addresses()->create([
                ...$permanentAddress,
                'address_type' => 'permanent',
            ]);

            // Save emergency contact only if at least one field has a value
            if (collect($emergencyContact)->contains(
                fn($value) => filled($value)
            )) {
                $employee->emergencyContacts()->create($emergencyContact);
            }
        });

        return redirect()
            ->route('employees.index')
            ->with('success', 'Employee successfully added.');
    }

    // Update the specified employee and their address information.
    public function update(Request $request, Employee $employee): RedirectResponse
    {
        $validated = $request->validate([
            'first_name' => ['required', 'string', 'max:100'],
            'middle_name' => ['nullable', 'string', 'max:100'],
            'last_name' => ['required', 'string', 'max:100'],
            'gender_id' => ['required', 'exists:genders,id'],
            'civil_status_id' => ['required', 'exists:civil_statuses,id'],
            'date_of_birth' => ['required', 'date', 'before:today'],
            'place_of_birth' => ['required', 'string', 'max:255'],
            'nationality_id' => ['required', 'exists:nationalities,id'],
            'religion' => ['nullable', 'string', 'max:100'],
            'contact_number' => ['required', 'string', 'max:30'],
            'email' => ['nullable', 'email', 'max:255'],
            'picture' => ['nullable', 'image', 'mimes:jpg,jpeg,png', 'max:2048'],

            // Emergency Contact
            'emergency_contact.name' => ['nullable', 'string', 'max:150'],
            'emergency_contact.contact_number' => ['nullable', 'string', 'max:30'],
            'emergency_contact.relationship' => ['nullable', 'string', 'max:100'],
            'emergency_contact.address' => ['nullable', 'string'],

            // Current Address
            'current_address.address_line' => ['required', 'string', 'max:255'],
            'current_address.barangay' => ['required', 'string', 'max:100'],
            'current_address.city_municipality' => ['required', 'string', 'max:100'],
            'current_address.province' => ['required', 'string', 'max:100'],
            'current_address.postal_code' => ['nullable', 'string', 'max:10'],

            // Permanent Address
            'permanent_address.address_line' => ['required', 'string', 'max:255'],
            'permanent_address.barangay' => ['required', 'string', 'max:100'],
            'permanent_address.city_municipality' => ['required', 'string', 'max:100'],
            'permanent_address.province' => ['required', 'string', 'max:100'],
            'permanent_address.postal_code' => ['nullable', 'string', 'max:10'],
        ]);

        $currentAddress = $validated['current_address'];
        $permanentAddress = $validated['permanent_address'];
        $emergencyContact = $validated['emergency_contact'] ?? [];

        unset(
            $validated['current_address'],
            $validated['permanent_address'],
            $validated['emergency_contact']
        );

        DB::transaction(function () use (
            $request,
            $employee,
            $validated,
            $currentAddress,
            $permanentAddress,
            $emergencyContact
        ) {
            // Replace the profile picture only when a new one is uploaded.
            if ($request->hasFile('picture')) {
                $oldPicture = $employee->picture;

                // Save the replacement profile picture directly to the public storage folder.
                $picture = $request->file('picture');
                $pictureName = uniqid('employee_', true) . '.' . $picture->extension();

                $picture->move(public_path('storage/employees'), $pictureName);

                $validated['picture'] = 'employees/' . $pictureName;

                // Delete the previous profile picture from the public storage folder.
                if ($oldPicture) {
                    $oldPicturePath = public_path('storage/' . $oldPicture);

                    if (is_file($oldPicturePath)) {
                        unlink($oldPicturePath);
                    }
                }
            } else {
                unset($validated['picture']);
            }

            // Update personal information.
            $employee->update($validated);

            // Update or create current address.
            $employee->addresses()->updateOrCreate(
                ['address_type' => 'current'],
                $currentAddress
            );

            // Update or create emergency contact
            if (collect($emergencyContact)->contains(fn($value) => filled($value))) {
                $existingEmergencyContact = $employee->emergencyContacts()->first();

                if ($existingEmergencyContact) {
                    $existingEmergencyContact->update($emergencyContact);
                } else {
                    $employee->emergencyContacts()->create($emergencyContact);
                }
            } else {
                // Remove the existing emergency contact if all fields are empty
                $employee->emergencyContacts()->delete();
            }

            // Update or create permanent address.
            $employee->addresses()->updateOrCreate(
                ['address_type' => 'permanent'],
                $permanentAddress
            );
        });

        return redirect()
            ->back()
            ->with('success', 'Employee information successfully updated.');
    }

    // Search for an employee by Employee ID and redirect to their details page.
    public function search(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'employee_id' => ['required', 'string', 'max:50'],
        ]);

        $employee = Employee::where(
            'employee_id',
            trim($validated['employee_id'])
        )->first();

        if (!$employee) {
            return back()->withErrors([
                'employee_id' => 'No employee found with that Employee ID.',
            ])->withInput();
        }

        return redirect()->route('employees.show', $employee);
    }


    // Display the specified employee details.
    public function show(Employee $employee): Response
    {

        // Load employee details and sort employment and compensation records from newest to oldest.
        $employee->load([
            'gender',
            'civilStatus',
            'nationality',
            'addresses',
            'emergencyContacts',
            'employeeStatus',
            'governmentIds',
            'bankAccounts',
            'files.uploader',

            'employments' => function ($query) {
                $query->orderByDesc('id')->with([
                    'employmentStatus',
                    'assignments.position',
                    'assignments.department',
                    'assignments.division',
                    'assignments.jobLevel',
                    'assignments.shiftSchedule',

                    'compensations' => function ($compensationQuery) {
                        $compensationQuery
                            ->orderByDesc('id')
                            ->with(['salaryType', 'taxStatus']);
                    },
                ]);
            },
        ]);


        return Inertia::render('employees/Show', [
            'employee' => $employee,

            // Provide dropdown options for Personal Details.
            'personalOptions' => [
                'genders' => \App\Models\Gender::orderBy('name')
                    ->get(['id', 'name']),

                'civilStatuses' => \App\Models\CivilStatus::orderBy('name')
                    ->get(['id', 'name']),

                'nationalities' => \App\Models\Nationality::orderBy('name')
                    ->get(['id', 'name']),
            ],

            // Provide dropdown options for Employment Details.
            'employmentOptions' => [
                'employeeStatuses' => \App\Models\EmployeeStatus::where('status', 'active')
                    ->orderBy('name')
                    ->get(['id', 'name']),

                'employmentStatuses' => \App\Models\EmploymentStatus::where('status', 'active')
                    ->orderBy('name')
                    ->get(['id', 'name']),

                'positions' => \App\Models\Position::where('status', 'active')
                    ->orderBy('position_name')
                    ->get(['id', 'position_name']),

                'departments' => \App\Models\Department::where('status', 'active')
                    ->orderBy('department_name')
                    ->get(['id', 'department_name']),

                'divisions' => \App\Models\Division::where('status', 'active')
                    ->orderBy('division_name')
                    ->get(['id', 'department_id', 'division_name']),

                'jobLevels' => \App\Models\JobLevel::where('status', 'active')
                    ->orderBy('name')
                    ->get(['id', 'name']),

                'shiftSchedules' => \App\Models\ShiftSchedule::where('status', 'active')
                    ->orderBy('name')
                    ->get(['id', 'name', 'start_time', 'end_time']),
            ],

            // Provide dropdown options for Compensation and Payroll.
            'compensationOptions' => [
                'salaryTypes' => \App\Models\SalaryType::orderBy('name')
                    ->get(['id', 'name']),

                'taxStatuses' => \App\Models\TaxStatus::orderBy('name')
                    ->get(['id', 'name']),
            ],
        ]);
    }
    // Save the employment details of the specified employee.
    public function saveEmploymentDetails(
        Request $request,
        Employee $employee
    ): RedirectResponse {
        $validated = $request->validate([
            // Employee Information
            'employee_status_id' => [
                'nullable',
                'exists:employee_statuses,id',
            ],

            // Employment Information
            'employment_status_id' => [
                'nullable',
                'exists:employment_statuses,id',
            ],
            'date_hired' => ['nullable', 'date'],
            'date_regularization' => ['nullable', 'date'],
            'separation_date' => ['nullable', 'date'],

            // Assignment Information
            'position_id' => ['nullable', 'exists:positions,id'],
            'department_id' => ['nullable', 'exists:departments,id'],
            'division_id' => [
                'nullable',
                Rule::exists('divisions', 'id')
                    ->where(fn($query) => $query->where(
                        'department_id',
                        $request->input('department_id')
                    )),
            ],
            'job_level_id' => ['nullable', 'exists:job_levels,id'],
            'shift_schedule_id' => [
                'nullable',
                'exists:shift_schedules,id',
            ],
            'immediate_supervisor' => [
                'nullable',
                'string',
                'max:255',
            ],
            'work_location' => [
                'nullable',
                'string',
                'max:255',
            ],
        ]);

        DB::transaction(function () use ($validated, $employee) {

            // 1. Update Employee Status.
            $employee->update([
                'employee_status_id' =>
                $validated['employee_status_id'] ?? null,
            ]);

            // 2. Find the latest employment record.
            $employment = $employee->employments()
                ->latest('id')
                ->first();

            $employmentData = [
                'date_hired' => $validated['date_hired'] ?? null,
                'date_regularization' =>
                $validated['date_regularization'] ?? null,
                'separation_date' =>
                $validated['separation_date'] ?? null,
                'employment_status_id' =>
                $validated['employment_status_id'] ?? null,
            ];

            if ($employment) {
                $employment->update($employmentData);
            } else {
                $employment = $employee->employments()
                    ->create($employmentData);
            }

            // 3. Prepare assignment information.
            $assignmentData = [
                'position_id' => $validated['position_id'] ?? null,
                'department_id' => $validated['department_id'] ?? null,
                'division_id' => $validated['division_id'] ?? null,
                'job_level_id' => $validated['job_level_id'] ?? null,
                'shift_schedule_id' =>
                $validated['shift_schedule_id'] ?? null,
                'immediate_supervisor' =>
                $validated['immediate_supervisor'] ?? null,
                'work_location' =>
                $validated['work_location'] ?? null,
            ];

            $hasAssignmentData = collect($assignmentData)
                ->contains(fn($value) => $value !== null && $value !== '');

            // 4. Find the current assignment.
            $currentAssignment = $employment->assignments()
                ->whereNull('effective_to')
                ->latest('id')
                ->first();

            if (!$hasAssignmentData) {
                // If HR clears all assignment fields,
                // close the current assignment without deleting history.
                if ($currentAssignment) {
                    $currentStart = $currentAssignment->effective_from;

                    $currentAssignment->update([
                        'effective_to' => $currentStart &&
                            $currentStart->toDateString() >= now()->toDateString()
                            ? now()->toDateString()
                            : now()->subDay()->toDateString(),
                    ]);
                }

                return;
            }

            if ($currentAssignment) {
                $hasChanges = collect($assignmentData)->contains(
                    fn($value, $key) =>
                    (string) ($currentAssignment->{$key} ?? '') !==
                        (string) ($value ?? '')
                );

                if (!$hasChanges) {
                    return;
                }

                $currentStart = $currentAssignment->effective_from;

                // If the assignment started today or in the future,
                // update it instead of creating overlapping history.
                if (
                    $currentStart &&
                    $currentStart->toDateString() >= now()->toDateString()
                ) {
                    $currentAssignment->update($assignmentData);

                    return;
                }

                // Close the previous assignment.
                $currentAssignment->update([
                    'effective_to' => now()->subDay()->toDateString(),
                ]);
            }

            // 5. Create the new assignment.
            $effectiveFrom = $employment->date_hired
                ? $employment->date_hired->toDateString()
                : now()->toDateString();

            if ($currentAssignment) {
                $effectiveFrom = now()->toDateString();
            }

            $employment->assignments()->create([
                ...$assignmentData,
                'effective_from' => $effectiveFrom,
            ]);
        });

        return redirect()
            ->back()
            ->with('success', 'Employment details successfully saved.');
    }

    // Save or update an employee's Government Benefits information.
    public function saveGovernmentBenefits(
        Request $request,
        Employee $employee
    ): RedirectResponse {
        // Validate the government identification numbers.
        $validated = $request->validate([
            'sss_number' => ['nullable', 'string', 'max:50'],
            'philhealth_number' => ['nullable', 'string', 'max:50'],
            'pagibig_number' => ['nullable', 'string', 'max:50'],
            'tin' => ['nullable', 'string', 'max:50'],
        ]);

        // Check whether at least one government ID has been provided.
        $hasGovernmentData = collect($validated)->contains(
            fn($value) => filled($value)
        );

        // Save or update the government ID record.
        DB::transaction(function () use ($employee, $validated, $hasGovernmentData) {
            if (!$hasGovernmentData) {
                // Remove the record if all government ID fields are cleared.
                $employee->governmentIds()->delete();

                return;
            }

            // Create a new record or update the employee's existing record.
            $employee->governmentIds()->updateOrCreate(
                ['employee_id' => $employee->id],
                $validated
            );
        });

        return redirect()
            ->back()
            ->with('success', 'Government Benefits information successfully saved.');
    }


    // Save or update an employee's Compensation and Bank Details.
    public function saveCompensation(
        Request $request,
        Employee $employee
    ): RedirectResponse {
        // Validate compensation and bank account information.
        $validated = $request->validate([
            'salary_type_id' => ['nullable', 'exists:salary_types,id'],
            // Validate Basic Salary as an optional numeric value.
            'basic_salary' => ['nullable', 'numeric', 'min:0'],
            'tax_status_id' => ['nullable', 'exists:tax_statuses,id'],
            'rice_allowance' => ['nullable', 'numeric', 'min:0'],
            'transpo_allowance' => ['nullable', 'numeric', 'min:0'],
            'meal_allowance' => ['nullable', 'numeric', 'min:0'],
            'de_minimis_allowance' => ['nullable', 'numeric', 'min:0'],

            'bank_name' => ['nullable', 'string', 'max:150'],
            'bank_account_number' => ['nullable', 'string', 'max:100'],
            'bank_account_status' => [
                'nullable',
                Rule::in(['active', 'inactive']),
            ],
        ]);

        // Separate compensation fields from bank account fields.
        $compensationData = [
            'salary_type_id' => $validated['salary_type_id'] ?? null,
            // Use zero when Basic Salary is left blank because the database requires a value.
            'basic_salary' => $validated['basic_salary'] ?? 0,
            'tax_status_id' => $validated['tax_status_id'] ?? null,
            'rice_allowance' => $validated['rice_allowance'] ?? null,
            'transpo_allowance' => $validated['transpo_allowance'] ?? null,
            'meal_allowance' => $validated['meal_allowance'] ?? null,
            'de_minimis_allowance' => $validated['de_minimis_allowance'] ?? null,
        ];

        $bankData = [
            'bank_name' => $validated['bank_name'] ?? null,
            'bank_account_number' => $validated['bank_account_number'] ?? null,
            'bank_account_status' => $validated['bank_account_status'] ?? null,
        ];

        // Check whether any compensation or bank information was provided.
        $hasCompensationData = collect($compensationData)->contains(
            fn($value) => $value !== null && $value !== ''
        );

        $hasBankData = collect($bankData)->contains(
            fn($value) => filled($value)
        );

        // Save compensation and bank details together.
        DB::transaction(function () use (
            $employee,
            $compensationData,
            $bankData,
            $hasCompensationData,
            $hasBankData
        ) {
            // Find the employee's latest employment record.
            $employment = $employee->employments()
                ->latest('id')
                ->first();

            // Save compensation only when an employment record exists.
            if ($hasCompensationData && $employment) {
                $compensation = $employment->compensations()
                    ->latest('id')
                    ->first();

                if ($compensation) {
                    $compensation->update($compensationData);
                } else {
                    $employment->compensations()->create([
                        ...$compensationData,
                        'effective_from' => now()->toDateString(),
                    ]);
                }
            }

            // Save or update the employee's primary bank account.
            if ($hasBankData) {
                $bankAccount = $employee->bankAccounts()
                    ->where('is_primary', true)
                    ->first();

                if ($bankAccount) {
                    $bankAccount->update($bankData);
                } else {
                    $employee->bankAccounts()->create([
                        ...$bankData,
                        'is_primary' => true,
                    ]);
                }
            }
        });

        return redirect()
            ->back()
            ->with('success', 'Compensation and Payroll information successfully saved.');
    }
}
