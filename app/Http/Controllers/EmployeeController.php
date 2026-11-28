<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;

class EmployeeController extends Controller
{
    // Display the employee list.....
    public function index(): Response
    {
        $employees = Employee::with([
            'gender',
            'civilStatus',
            'nationality',
            'employments.employmentStatus',
        ])
            ->latest()
            ->paginate(10);

        return Inertia::render('employees/Index', [
            'employees' => $employees,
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
            'contact_number' => ['required', 'string', 'max:30'],
            'email' => ['nullable', 'email', 'max:255'],
            'picture' => ['nullable', 'image', 'mimes:jpg,jpeg,png', 'max:2048'],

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
            $validated['picture'] = $request->file('picture')
                ->store('employees', 'public');
        }

        // Separate address data from employee data.
        $currentAddress = $validated['current_address'];
        $permanentAddress = $validated['permanent_address'];

        unset($validated['current_address'], $validated['permanent_address']);

        // Save employee and addresses together.
        DB::transaction(function () use ($validated, $currentAddress, $permanentAddress) {

            $employee = Employee::create($validated);

            $employee->addresses()->create([
                ...$currentAddress,
                'address_type' => 'current',
            ]);

            $employee->addresses()->create([
                ...$permanentAddress,
                'address_type' => 'permanent',
            ]);
        });

        return redirect()
            ->route('employees.index')
            ->with('success', 'Employee successfully added.');
    }
}
