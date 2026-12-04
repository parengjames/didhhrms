<?php

namespace App\Http\Controllers;

use App\Models\ShiftSchedule;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Carbon\Carbon;

class ShiftScheduleController extends Controller
{
    // Display shift schedules with search, sorting, and pagination.
    public function index(Request $request): Response
    {
        $allowedSortColumns = [
            'name',
            'start_time',
            'end_time',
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

        $shiftSchedules = ShiftSchedule::withCount('employmentAssignments')
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($subQuery) use ($search) {
                    $subQuery
                        ->where('name', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->orderBy($sortBy, $sortDirection)
            ->orderBy('id')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('configurations/shift-schedules/Index', [
            'shiftSchedules' => $shiftSchedules,
            'sort' => $sortBy,
            'direction' => $sortDirection,
            'search' => $search,
        ]);
    }

    // Store a new shift schedule.
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('shift_schedules', 'name'),
            ],
            'start_time' => ['nullable', 'date_format:h:i A'],
            'end_time' => ['nullable', 'date_format:h:i A'],
            'description' => ['nullable', 'string'],
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]);

        $validated['start_time'] = !empty($validated['start_time'])
            ? Carbon::createFromFormat('h:i A', $validated['start_time'])->format('H:i:s')
            : null;

        $validated['end_time'] = !empty($validated['end_time'])
            ? Carbon::createFromFormat('h:i A', $validated['end_time'])->format('H:i:s')
            : null;

        ShiftSchedule::create($validated);

        return redirect()
            ->back()
            ->with('success', 'Shift schedule successfully added.');
    }

    // Update an existing shift schedule.
    public function update(
        Request $request,
        ShiftSchedule $shiftSchedule
    ): RedirectResponse {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('shift_schedules', 'name')
                    ->ignore($shiftSchedule->id),
            ],
            'start_time' => ['nullable', 'date_format:h:i A'],
            'end_time' => ['nullable', 'date_format:h:i A'],
            'description' => ['nullable', 'string'],
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]);
        $validated['start_time'] = !empty($validated['start_time'])
            ? Carbon::createFromFormat('h:i A', $validated['start_time'])->format('H:i:s')
            : null;

        $validated['end_time'] = !empty($validated['end_time'])
            ? Carbon::createFromFormat('h:i A', $validated['end_time'])->format('H:i:s')
            : null;

        $shiftSchedule->update($validated);

        return redirect()
            ->back()
            ->with('success', 'Shift schedule successfully updated.');
    }

    // Delete a shift schedule if it is not assigned to employees.
    public function destroy(ShiftSchedule $shiftSchedule): RedirectResponse
    {
        if ($shiftSchedule->employmentAssignments()->exists()) {
            return redirect()
                ->back()
                ->with(
                    'error',
                    'This shift schedule cannot be deleted because it is assigned to employees.'
                );
        }

        $shiftSchedule->delete();

        return redirect()
            ->back()
            ->with('success', 'Shift schedule successfully deleted.');
    }
}
