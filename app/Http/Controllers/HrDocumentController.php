<?php

namespace App\Http\Controllers;

use App\Models\HrDocument;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
// Import the HR document category model.
use App\Models\HrDocumentCategory;

class HrDocumentController extends Controller
{
    // Display HR documents with search and category filtering.

    public function index(Request $request): Response
    {
        // Retrieve HR documents together with their category and uploader.
        $documents = HrDocument::query()
            ->with([
                'uploader:id,name',
                'category:id,name',
            ])
            ->when($request->filled('search'), function ($query) use ($request) {
                // Search document details and the related category name.
                $search = $request->search;

                $query->where(function ($query) use ($search) {
                    $query->where('document_name', 'like', "%{$search}%")
                        ->orWhere('original_name', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%")
                        ->orWhereHas('category', function ($categoryQuery) use ($search) {
                            $categoryQuery->where('name', 'like', "%{$search}%");
                        });
                });
            })
            ->when($request->filled('category_id'), function ($query) use ($request) {
                // Filter documents by the selected category.
                $query->where('category_id', $request->category_id);
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        // Send documents, categories, and active filters to the page.
        return Inertia::render('hr-documents/Index', [
            'documents' => $documents,
            'categories' => HrDocumentCategory::orderBy('name')->get(['id', 'name']),
            'filters' => $request->only('search', 'category_id'),
        ]);
    }
}
