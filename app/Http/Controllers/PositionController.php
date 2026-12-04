<?php

namespace App\Http\Controllers;

use App\Models\Position;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class PositionController extends Controller
{
    // Display positions with search, sorting, and pagination.
    public function index(Request $request): Response
    {
        $allowedSortColumns = [
            'position_name',
            'employment_assignments_count',
            'status',
        ];

        $sortBy = $request->query('sort', 'position_name');
        $sortDirection = $request->query('direction', 'asc');
        $search = trim((string) $request->query('search', ''));

        if (!in_array($sortBy, $allowedSortColumns, true)) {
            $sortBy = 'position_name';
        }

        if (!in_array($sortDirection, ['asc', 'desc'], true)) {
            $sortDirection = 'asc';
        }

        $positions = Position::withCount('employmentAssignments')
            ->when($search !== '', function ($query) use ($search) {
                $query->where('position_name', 'like', "%{$search}%");
            })
            ->orderBy($sortBy, $sortDirection)
            ->orderBy('id')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('configurations/positions/Index', [
            'positions' => $positions,
            'sort' => $sortBy,
            'direction' => $sortDirection,
            'search' => $search,
        ]);
    }

    // Store a new position.
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'position_name' => [
                'required',
                'string',
                'max:150',
                Rule::unique('positions', 'position_name'),
            ],
            'description' => ['nullable', 'string'],
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]);

        Position::create($validated);

        return redirect()
            ->back()
            ->with('success', 'Position successfully added.');
    }

    // Update an existing position.
    public function update(
        Request $request,
        Position $position
    ): RedirectResponse {
        $validated = $request->validate([
            'position_name' => [
                'required',
                'string',
                'max:150',
                Rule::unique('positions', 'position_name')
                    ->ignore($position->id),
            ],
            'description' => ['nullable', 'string'],
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]);

        $position->update($validated);

        return redirect()
            ->back()
            ->with('success', 'Position successfully updated.');
    }

    // Delete a position if it is not assigned to employees.
    public function destroy(Position $position): RedirectResponse
    {
        if ($position->employmentAssignments()->exists()) {
            return redirect()
                ->back()
                ->with(
                    'error',
                    'This position cannot be deleted because it is assigned to employees.'
                );
        }

        $position->delete();

        return redirect()
            ->back()
            ->with('success', 'Position successfully deleted.');
    }
}
