<?php

namespace App\Http\Controllers;

use App\Models\TaxStatus;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class TaxStatusController extends Controller
{
    public function index(Request $request): Response
    {
        $allowedSortColumns = [
            'name',
            'description',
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

        $taxStatuses = TaxStatus::query()
            ->withCount('compensations')
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->orderBy($sortBy, $sortDirection)
            ->orderBy('id')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render(
            'configurations/tax-statuses/Index',
            [
                'taxStatuses' => $taxStatuses,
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
                Rule::unique('tax_statuses', 'name'),
            ],
            'description' => [
                'nullable',
                'string',
                'max:255',
            ],
        ]);

        TaxStatus::create($validated);

        return back()->with('success', 'Tax status successfully added.');
    }

    public function update(Request $request, TaxStatus $taxStatus): RedirectResponse
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('tax_statuses', 'name')->ignore($taxStatus->id),
            ],
            'description' => [
                'nullable',
                'string',
                'max:255',
            ],
        ]);

        $taxStatus->update($validated);

        return back()->with('success', 'Tax status successfully updated.');
    }

    public function destroy(TaxStatus $taxStatus): RedirectResponse
    {
        if ($taxStatus->compensations()->exists()) {
            return back()->with(
                'error',
                'This tax status cannot be deleted because it is assigned to employee compensation records.'
            );
        }

        $taxStatus->delete();

        return back()->with('success', 'Tax status successfully deleted.');
    }
}
