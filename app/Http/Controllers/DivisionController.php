<?php

namespace App\Http\Controllers;

use App\Models\Department;
use App\Models\Division;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class DivisionController extends Controller
{
    // Display divisions with search, sorting, and pagination.
    public function index(Request $request): Response
    {
        $allowedSortColumns = [
            'division_name',
            'department_id',
            'employment_assignments_count',
            'status',
        ];

        $sortBy = $request->query('sort', 'division_name');
        $sortDirection = $request->query('direction', 'asc');
        $search = trim((string) $request->query('search', ''));

        if (!in_array($sortBy, $allowedSortColumns, true)) {
            $sortBy = 'division_name';
        }

        if (!in_array($sortDirection, ['asc', 'desc'], true)) {
            $sortDirection = 'asc';
        }

        $divisions = Division::with('department')
            ->withCount('employmentAssignments')
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($subQuery) use ($search) {
                    $subQuery
                        ->where('division_name', 'like', "%{$search}%")
                        ->orWhereHas('department', function ($departmentQuery) use ($search) {
                            $departmentQuery->where(
                                'department_name',
                                'like',
                                "%{$search}%"
                            );
                        });
                });
            })
            ->orderBy($sortBy, $sortDirection)
            ->orderBy('id')
            ->paginate(10)
            ->withQueryString();

        $departments = Department::where('status', 'active')
            ->orderBy('department_name')
            ->get(['id', 'department_name']);

        return Inertia::render('configurations/divisions/Index', [
            'divisions' => $divisions,
            'departments' => $departments,
            'sort' => $sortBy,
            'direction' => $sortDirection,
            'search' => $search,
        ]);
    }

    // Store a new division.
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'department_id' => [
                'required',
                'exists:departments,id',
            ],
            'division_name' => [
                'required',
                'string',
                'max:150',
                Rule::unique('divisions', 'division_name')
                    ->where('department_id', $request->input('department_id')),
            ],
            'description' => ['nullable', 'string'],
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]);

        Division::create($validated);

        return redirect()
            ->back()
            ->with('success', 'Division successfully added.');
    }

    // Update an existing division.
    public function update(
        Request $request,
        Division $division
    ): RedirectResponse {
        $validated = $request->validate([
            'department_id' => [
                'required',
                'exists:departments,id',
            ],
            'division_name' => [
                'required',
                'string',
                'max:150',
                Rule::unique('divisions', 'division_name')
                    ->where('department_id', $request->input('department_id'))
                    ->ignore($division->id),
            ],
            'description' => ['nullable', 'string'],
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]);

        $division->update($validated);

        return redirect()
            ->back()
            ->with('success', 'Division successfully updated.');
    }

    // Delete a division if it is not being used.
    public function destroy(Division $division): RedirectResponse
    {
        if ($division->employmentAssignments()->exists()) {
            return redirect()
                ->back()
                ->with(
                    'error',
                    'This division cannot be deleted because it is currently assigned to employees.'
                );
        }

        $division->delete();

        return redirect()
            ->back()
            ->with('success', 'Division successfully deleted.');
    }
}
