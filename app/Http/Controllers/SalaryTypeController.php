<?php

namespace App\Http\Controllers;

use App\Models\SalaryType;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class SalaryTypeController extends Controller
{
    // Display, search, sort, and paginate salary types.
    public function index(Request $request): Response
    {
        $allowedSorts = ['name', 'description', 'created_at','compensations_count',];

        $sort = in_array($request->input('sort'), $allowedSorts, true)
            ? $request->input('sort')
            : 'name';

        $direction = $request->input('direction') === 'desc'
            ? 'desc'
            : 'asc';

        $salaryTypes = SalaryType::query()
            ->withCount('compensations')
            ->when($request->search, function ($query, $search) {
                $query->where(function ($query) use ($search) {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->orderBy($sort, $direction)
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('configurations/salary-types/Index', [
            'salaryTypes' => $salaryTypes,
            'filters' => [
                'search' => $request->search,
                'sort' => $sort,
                'direction' => $direction,
            ],
        ]);
    }

    // Create a new salary type.
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:100',
                'unique:salary_types,name',
            ],
            'description' => ['nullable', 'string', 'max:255'],
        ]);

        SalaryType::create($validated);

        return redirect()
            ->back()
            ->with('success', 'Salary type successfully added.');
    }

    // Update an existing salary type.
    public function update(
        Request $request,
        SalaryType $salaryType
    ): RedirectResponse {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:100',
                Rule::unique('salary_types', 'name')->ignore($salaryType->id),
            ],
            'description' => ['nullable', 'string', 'max:255'],
        ]);

        $salaryType->update($validated);

        return redirect()
            ->back()
            ->with('success', 'Salary type successfully updated.');
    }

    // Delete a salary type that is not being used by employee compensation records.
    public function destroy(SalaryType $salaryType): RedirectResponse
    {
        if ($salaryType->compensations()->exists()) {
            return redirect()
                ->back()
                ->with('error', 'This salary type cannot be deleted because it is already assigned to employee compensation records.');
        }

        $salaryType->delete();

        return redirect()
            ->back()
            ->with('success', 'Salary type successfully deleted.');
    }
}