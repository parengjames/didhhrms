<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use App\Models\EmployeeFile;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class EmployeeFileController extends Controller
{
    // Define the document categories accepted by the HRMS.
    private const CATEGORIES = [
        'Employment Contract',
        'Valid IDs',
        'Government Documents',
        'Medical Records',
        'Educational Records',
        'Certificates',
        'Others',
    ];

    // Upload a document and save its information.
    public function store(Request $request, Employee $employee): RedirectResponse
    {
        // Validate document information and uploaded file.
        $validated = $request->validate([
            'document_name' => ['required', 'string', 'max:255'],
            'category' => ['required', Rule::in(self::CATEGORIES)],
            'description' => ['nullable', 'string', 'max:2000'],
            'file' => [
                'required',
                'file',
                'max:10240',
                'mimes:pdf,doc,docx,xls,xlsx,csv,ppt,pptx,txt,rtf,jpg,jpeg,png',
            ],
        ]);

        // Store the uploaded document in private local storage.
        $uploadedFile = $request->file('file');

        $filePath = $uploadedFile->store(
            "employee-files/{$employee->id}",
            'local'
        );

        // Create the employee document database record.
        $employee->files()->create([
            'uploaded_by' => $request->user()->id,
            'document_name' => $validated['document_name'],
            'category' => $validated['category'],
            'description' => $validated['description'] ?? null,
            'original_name' => $uploadedFile->getClientOriginalName(),
            'file_path' => $filePath,
            'mime_type' => $uploadedFile->getMimeType(),
            'file_size' => $uploadedFile->getSize(),
        ]);

        return redirect()
            ->back()
            ->with('success', 'Employee document successfully uploaded.');
    }

    // Open supported employee documents in the browser.
    public function view(Employee $employee, EmployeeFile $employeeFile)
    {
        // Ensure the document belongs to this employee.
        abort_unless(
            $employeeFile->employee_id === $employee->id,
            404
        );

        // Resolve the private document path.
        $filePath = Storage::disk('local')->path(
            $employeeFile->file_path
        );

        // Confirm that the document exists.
        abort_unless(file_exists($filePath), 404);

        // Allow only PDF and image files to open in the browser.
        $mimeType = $employeeFile->mime_type;

        abort_unless(
            in_array($mimeType, [
                'application/pdf',
                'image/jpeg',
                'image/png',
            ]),
            415
        );

        // Display the document inline in the browser.
        return response()->file($filePath, [
            'Content-Type' => $mimeType,
            'Content-Disposition' => 'inline; filename="' .
                addslashes($employeeFile->original_name) . '"',
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }

    // Download a document belonging to the specified employee.
    public function download(
        Employee $employee,
        EmployeeFile $employeeFile
    ) {
        // Prevent access to documents belonging to another employee.
        abort_unless(
            $employeeFile->employee_id === $employee->id,
            404
        );

        // Resolve the private document's physical storage path.
        $filePath = Storage::disk('local')->path($employeeFile->file_path);

        // Confirm that the physical document exists.
        abort_unless(
            file_exists($filePath),
            404
        );

        // Download the document using its original filename.
        return response()->download(
            $filePath,
            $employeeFile->original_name
        );
    }

    // Permanently delete a document and its physical file.
    public function destroy(
        Employee $employee,
        EmployeeFile $employeeFile
    ): RedirectResponse {
        // Prevent deletion of documents belonging to another employee.
        abort_unless(
            $employeeFile->employee_id === $employee->id,
            404
        );

        // Permanently remove the physical file from private storage.
        if ($employeeFile->file_path) {
            $deleted = Storage::disk('local')->delete(
                $employeeFile->file_path
            );

            // Keep the database record if physical deletion fails.
            if (!$deleted) {
                return redirect()
                    ->back()
                    ->with('error', 'The document could not be deleted from storage.');
            }
        }

        // Permanently remove the document database record.
        $employeeFile->delete();

        return redirect()
            ->back()
            ->with('success', 'Employee document permanently deleted.');
    }
}
