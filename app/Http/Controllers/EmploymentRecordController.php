<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Employee;
use Inertia\Inertia;
use Inertia\Response;

class EmploymentRecordController extends Controller
{
    public function index(): Response
    {
        $employees = Employee::with([
            'employments.employmentStatus',
            'employments.assignments.department',
            'employments.assignments.section',
            'employments.assignments.position',
        ])
            ->orderBy('last_name')
            ->paginate(10);

        return Inertia::render('employment-records/Index', [
            'employees' => $employees,
        ]);
    }
}
