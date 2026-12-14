<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class HrDocument extends Model
{
    // Define the fields allowed for document creation and updates.
    protected $fillable = [
        'document_name',
        'category_id',
        'description',
        'original_name',
        'file_path',
        'mime_type',
        'file_size',
        'uploaded_by',
        'is_visible_to_employees',
    ];

    // Cast visibility and file size to their appropriate types.
    protected function casts(): array
    {
        return [
            'is_visible_to_employees' => 'boolean',
            'file_size' => 'integer',
        ];
    }

    // Connect each document to its category.
    public function category(): BelongsTo
    {
        return $this->belongsTo(HrDocumentCategory::class, 'category_id');
    }

    // Connect each document to its uploading HR user.
    public function uploader(): BelongsTo
    {
        return $this->belongsTo(User::class, 'uploaded_by');
    }
}
