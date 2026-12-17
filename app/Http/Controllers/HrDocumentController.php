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
            // Hide HR-only documents from regular employees.
            ->when(
                !in_array($request->user()->role, [
                    'superadmin',
                    'hr_admin',
                    'hr_staff',
                ], true),
                function ($query) {
                    $query->where('is_visible_to_employees', true);
                }
            )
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

            // Pass the authenticated user's role to the document management page.
            'auth' => [
                'user' => [
                    'role' => $request->user()->role,
                ],
            ],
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

    // Display an HR document securely in the browser.
    public function view(HrDocument $document)
    {
        // Restrict employee access to documents marked as visible.
        abort_unless(
            $this->isHrUser(request()) || $document->is_visible_to_employees,
            403
        );

        $filePath = Storage::disk('local')->path($document->file_path);

        abort_unless(is_file($filePath), 404);

        return response()->file($filePath, [
            'Content-Disposition' => 'inline; filename="' .
                addslashes($document->original_name) . '"',
        ]);
    }

    // Download an HR document securely.
    public function download(HrDocument $document)
    {
        // Only HR users can delete HR documents.
        abort_unless($this->isHrUser(request()), 403);
        $filePath = Storage::disk('local')->path($document->file_path);

        abort_unless(is_file($filePath), 404);

        return response()->download(
            $filePath,
            $document->original_name
        );
    }

    // Delete an HR document and its private file.
    public function destroy(HrDocument $document)
    {
        Storage::disk('local')->delete($document->file_path);

        $document->delete();

        return back()->with('success', 'HR document successfully deleted.');
    }

    // Check whether the authenticated user belongs to HR.
    private function isHrUser(Request $request): bool
    {
        return in_array($request->user()->role, [
            'superadmin',
            'hr_admin',
            'hr_staff',
        ], true);
    }

    // Update the employee visibility of an HR document.
    public function updateVisibility(Request $request, HrDocument $document)
    {
        // Only HR users can change document visibility.
        abort_unless($this->isHrUser($request), 403);

        // Validate the visibility setting.
        $validated = $request->validate([
            'is_visible_to_employees' => ['required', 'boolean'],
        ]);

        // Save the updated visibility setting.
        $document->update([
            'is_visible_to_employees' => $validated['is_visible_to_employees'],
        ]);

        return back()->with(
            'success',
            'Document visibility successfully updated.'
        );
    }
}
