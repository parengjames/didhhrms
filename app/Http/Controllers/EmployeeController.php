<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use Inertia\Inertia;
use Inertia\Response;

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
}
