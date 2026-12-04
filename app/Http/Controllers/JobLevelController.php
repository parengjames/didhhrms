<?php

namespace App\Http\Controllers;

use App\Models\JobLevel;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class JobLevelController extends Controller
{
    // Display job levels with search, sorting, and pagination.
    public function index(Request $request): Response
    {
        $allowedSortColumns = [
            'name',
            'employment_assignments_count',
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

        $jobLevels = JobLevel::withCount('employmentAssignments')
            ->when($search !== '', function ($query) use ($search) {
                $query->where('name', 'like', "%{$search}%");
            })
            ->orderBy($sortBy, $sortDirection)
            ->orderBy('id')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('configurations/job-levels/Index', [
            'jobLevels' => $jobLevels,
            'sort' => $sortBy,
            'direction' => $sortDirection,
            'search' => $search,
        ]);
    }

    // Store a new job level.
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('job_levels', 'name'),
            ],
            'description' => ['nullable', 'string'],
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]);

        JobLevel::create($validated);

        return redirect()
            ->back()
            ->with('success', 'Job level successfully added.');
    }

    // Update an existing job level.
    public function update(
        Request $request,
        JobLevel $jobLevel
    ): RedirectResponse {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('job_levels', 'name')
                    ->ignore($jobLevel->id),
            ],
            'description' => ['nullable', 'string'],
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]);

        $jobLevel->update($validated);

        return redirect()
            ->back()
            ->with('success', 'Job level successfully updated.');
    }

    // Delete a job level if it is not assigned to employees.
    public function destroy(JobLevel $jobLevel): RedirectResponse
    {
        if ($jobLevel->employmentAssignments()->exists()) {
            return redirect()
                ->back()
                ->with(
                    'error',
                    'This job level cannot be deleted because it is assigned to employees.'
                );
        }

        $jobLevel->delete();

        return redirect()
            ->back()
            ->with('success', 'Job level successfully deleted.');
    }
}