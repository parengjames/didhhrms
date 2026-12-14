<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class HrDocumentCategory extends Model
{
    // Define the fields allowed for category creation and updates.
    protected $fillable = [
        'name',
        'description',
    ];

    // Connect each category to its uploaded HR documents.
    public function documents(): HasMany
    {
        return $this->hasMany(HrDocument::class, 'category_id');
    }
}

