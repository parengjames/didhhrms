<?php

namespace App\Http\Controllers;

use App\Models\Department;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class DepartmentController extends Controller
{

    // Display a listing of departments with search, sorting, and pagination.
    public function index(Request $request): Response
    {
        $allowedSortColumns = [
            'department_name',
            'divisions_count',
            'assignments_count',
            'status',
        ];

        $sortBy = $request->query('sort', 'department_name');
        $sortDirection = $request->query('direction', 'asc');
        $search = trim((string) $request->query('search', ''));

        if (!in_array($sortBy, $allowedSortColumns, true)) {
            $sortBy = 'department_name';
        }

        if (!in_array($sortDirection, ['asc', 'desc'], true)) {
            $sortDirection = 'asc';
        }

        $departments = Department::withCount([
            'divisions',
            'assignments',
        ])
            ->when($search !== '', function ($query) use ($search) {
                $query->where(
                    'department_name',
                    'like',
                    "%{$search}%"
                );
            })
            ->orderBy($sortBy, $sortDirection)
            ->orderBy('id')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('configurations/departments/Index', [
            'departments' => $departments,
            'sort' => $sortBy,
            'direction' => $sortDirection,
            'search' => $search,
        ]);
    }


    // Store a new department.
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'department_name' => [
                'required',
                'string',
                'max:150',
                'unique:departments,department_name',
            ],
            'description' => ['nullable', 'string'],
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]);

        Department::create($validated);

        return redirect()
            ->back()
            ->with('success', 'Department successfully added.');
    }

    // Update an existing department.
    public function update(
        Request $request,
        Department $department
    ): RedirectResponse {
        $validated = $request->validate([
            'department_name' => [
                'required',
                'string',
                'max:150',
                Rule::unique('departments', 'department_name')
                    ->ignore($department->id),
            ],
            'description' => ['nullable', 'string'],
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]);

        $department->update($validated);

        return redirect()
            ->back()
            ->with('success', 'Department successfully updated.');
    }

    // Delete a department if it is not being used.
    public function destroy(Department $department): RedirectResponse
    {
        if (
            $department->divisions()->exists() ||
            $department->assignments()->exists()
        ) {
            return redirect()
                ->back()
                ->with('error', 'This department cannot be deleted because it is currently being used.');
        }

        $department->delete();

        return redirect()
            ->back()
            ->with('success', 'Department successfully deleted.');
    }
}
