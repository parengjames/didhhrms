<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ShiftSchedule extends Model
{
    protected $fillable = [
        'name',
        'start_time',
        'end_time',
        'description',
        'status',
    ];

    public function employmentAssignments(): HasMany
    {
        return $this->hasMany(EmployeeEmploymentAssignment::class);
    }
}
