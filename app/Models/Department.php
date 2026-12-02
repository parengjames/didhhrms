<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Department extends Model
{
    protected $fillable = [
        'department_name',
        'description',
        'status',
    ];

    public function divisions(): HasMany
    {
        return $this->hasMany(Division::class);
    }

    public function assignments(): HasMany
    {
        return $this->hasMany(EmployeeEmploymentAssignment::class);
    }
}