<?php

namespace App\Http\Controllers;

use App\Models\HrDocumentCategory;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\Rule;

class HrDocumentCategoryController extends Controller
{
    // Display all HR document categories.
    public function index()
    {
        $categories = HrDocumentCategory::query()
            ->withCount('documents')
            ->orderBy('name')
            ->get();

        return response()->json($categories);
    }

    // Create a new HR document category.
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:100',
                'unique:hr_document_categories,name',
            ],
        ]);

        HrDocumentCategory::create($validated);

        return back()->with('success', 'Category successfully created.');
    }

    // Rename an existing HR document category.
    public function update(
        Request $request,
        HrDocumentCategory $category
    ): RedirectResponse {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:100',
                Rule::unique('hr_document_categories', 'name')
                    ->ignore($category->id),
            ],
        ]);

        $category->update($validated);

        return back()->with('success', 'Category successfully updated.');
    }

    // Prevent deletion when the category still contains HR documents.
    public function destroy(HrDocumentCategory $category): RedirectResponse
    {
        if ($category->documents()->exists()) {
            return back()->withErrors([
                'category' => 'This category cannot be deleted because it contains HR documents.',
            ]);
        }

        $category->delete();

        return back()->with('success', 'Category successfully deleted.');
    }
}
