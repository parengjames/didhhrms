<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class SalaryType extends Model
{
    // Allow salary type names and descriptions to be saved.
    protected $fillable = [
        'name',
        'description',
    ];

    // Connect each salary type to its employee compensation records.
    public function compensations(): HasMany
    {
        return $this->hasMany(EmployeeCompensation::class);
    }
}