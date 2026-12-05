<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use App\Models\EmployeeStatus;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class EmployeeStatusController extends Controller
{
    // Display employee statuses with search, sorting, and pagination.
    public function index(Request $request): Response
    {
        $allowedSortColumns = [
            'name',
            'status',
        ];

        $sortBy = $request->query('sort', 'name');
        $sortDirection = $request->query('direction', 'asc');
        $search = trim((string) $request->query('search', ''));

        if (!in_array($sortBy, $allowedSortColumns, true)) {
            $sortBy = 'name';
        }

        if (!in_array($sortDirection, ['asc', 'desc'], true)) {
            $sortDirection = 'asc';
        }

        $employeeStatuses = EmployeeStatus::query()
            ->withCount('employees')
            ->when($search !== '', function ($query) use ($search) {
                $query->where('name', 'like', "%{$search}%");
            })
            ->orderBy($sortBy, $sortDirection)
            ->orderBy('id')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render(
            'configurations/employee-statuses/Index',
            [
                'employeeStatuses' => $employeeStatuses,
                'sort' => $sortBy,
                'direction' => $sortDirection,
                'search' => $search,
            ]
        );
    }

    // Store a new employee status.
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('employee_statuses', 'name'),
            ],
            'status' => [
                'required',
                Rule::in(['active', 'inactive']),
            ],
        ]);

        EmployeeStatus::create($validated);

        return back()->with(
            'success',
            'Employee status successfully added.'
        );
    }

    // Update an existing employee status.
    public function update(
        Request $request,
        EmployeeStatus $employeeStatus
    ): RedirectResponse {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('employee_statuses', 'name')
                    ->ignore($employeeStatus->id),
            ],
            'status' => [
                'required',
                Rule::in(['active', 'inactive']),
            ],
        ]);

        $employeeStatus->update($validated);

        return back()->with(
            'success',
            'Employee status successfully updated.'
        );
    }

    // Delete only if the status is not assigned to employees.
    public function destroy(
        EmployeeStatus $employeeStatus
    ): RedirectResponse {
        $isAssigned = Employee::where(
            'employee_status_id',
            $employeeStatus->id
        )->exists();

        if ($isAssigned) {
            return back()->with(
                'error',
                'This employee status cannot be deleted because it is assigned to employee records.'
            );
        }

        $employeeStatus->delete();

        return back()->with(
            'success',
            'Employee status successfully deleted.'
        );
    }
}
