<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Position extends Model
{
    protected $fillable = [
        'position_name',
        'description',
        'status',
    ];

    public function employmentAssignments(): HasMany
    {
        return $this->hasMany(EmployeeEmploymentAssignment::class);
    }
}
