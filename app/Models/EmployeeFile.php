<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EmployeeFile extends Model
{
    // Define the fields allowed when creating or updating employee files.
    protected $fillable = [
        'employee_id',
        'uploaded_by',
        'document_name',
        'category',
        'description',
        'original_name',
        'file_path',
        'mime_type',
        'file_size',
    ];

    // Connect the document to its employee.
    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }

    // Connect the document to the HR user who uploaded it.
    public function uploader(): BelongsTo
    {
        return $this->belongsTo(User::class, 'uploaded_by');
    }
}
