<?php

namespace App\Http\Controllers;

use App\Models\EmploymentStatus;
use App\Models\EmployeeEmployment;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class EmploymentStatusController extends Controller
{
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

        $employmentStatuses = EmploymentStatus::query()
            ->withCount([
                'employeeEmployments',
            ])
            ->when($search !== '', function ($query) use ($search) {
                $query->where('name', 'like', "%{$search}%");
            })
            ->orderBy($sortBy, $sortDirection)
            ->orderBy('id')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render(
            'configurations/employment-statuses/Index',
            [
                'employmentStatuses' => $employmentStatuses,
                'sort' => $sortBy,
                'direction' => $sortDirection,
                'search' => $search,
            ]
        );
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('employment_statuses', 'name'),
            ],
            'status' => [
                'required',
                Rule::in(['active', 'inactive']),
            ],
        ]);

        EmploymentStatus::create($validated);

        return back()->with(
            'success',
            'Employment status successfully added.'
        );
    }

    public function update(
        Request $request,
        EmploymentStatus $employmentStatus
    ): RedirectResponse {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('employment_statuses', 'name')
                    ->ignore($employmentStatus->id),
            ],
            'status' => [
                'required',
                Rule::in(['active', 'inactive']),
            ],
        ]);

        $employmentStatus->update($validated);

        return back()->with(
            'success',
            'Employment status successfully updated.'
        );
    }

    public function destroy(
        EmploymentStatus $employmentStatus
    ): RedirectResponse {
        $isAssigned = EmployeeEmployment::where(
            'employment_status_id',
            $employmentStatus->id
        )->exists();

        if ($isAssigned) {
            return back()->with(
                'error',
                'This employment status cannot be deleted because it is assigned to employee records.'
            );
        }

        $employmentStatus->delete();

        return back()->with(
            'success',
            'Employment status successfully deleted.'
        );
    }
}
