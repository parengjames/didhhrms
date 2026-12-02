<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class JobLevel extends Model
{
    protected $fillable = [
        'name',
        'description',
        'status',
    ];

    public function employmentAssignments(): HasMany
    {
        return $this->hasMany(EmployeeEmploymentAssignment::class);
    }
}
