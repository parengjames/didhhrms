<?php

namespace App\Http\Controllers;

use App\Models\HrDocument;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\HrDocumentCategory;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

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

    // Upload a new HR document to private storage.
public function store(Request $request)
{
    $validated = $request->validate([
        'document_name' => ['required', 'string', 'max:255'],
        'category_id' => [
            'required',
            'integer',
            Rule::exists('hr_document_categories', 'id'),
        ],
        'description' => ['nullable', 'string', 'max:1000'],
        'file' => [
            'required',
            'file',
            'max:10240',
            'mimes:pdf,doc,docx,xls,xlsx,ppt,pptx,jpg,jpeg,png',
        ],
        'is_visible_to_employees' => ['required', 'boolean'],
    ]);

    // Store the uploaded file in the private HR documents directory.
    $file = $request->file('file');
    $filePath = $file->store('hr-documents', 'local');

    // Save the uploaded document details in the database.
    HrDocument::create([
        'document_name' => $validated['document_name'],
        'category_id' => $validated['category_id'],
        'description' => $validated['description'] ?? null,
        'original_name' => $file->getClientOriginalName(),
        'file_path' => $filePath,
        'mime_type' => $file->getMimeType(),
        'file_size' => $file->getSize(),
        'uploaded_by' => $request->user()->id,
        'is_visible_to_employees' => $validated['is_visible_to_employees'],
    ]);

    return back()->with('success', 'HR document successfully uploaded.');
}
}
