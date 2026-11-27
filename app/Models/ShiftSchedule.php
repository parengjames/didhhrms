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

    protected function casts(): array
    {
        return [];
    }

    public function assignments(): HasMany
    {
        return $this->hasMany(EmployeeEmploymentAssignment::class);
    }
}