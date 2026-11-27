<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class EmployeeEmployment extends Model
{
    protected $fillable = [
        'employee_id',
        'date_hired',
        'date_regularization',
        'separation_date',
        'employment_status_id',
        'remarks',
    ];

    protected function casts(): array
    {
        return [
            'date_hired' => 'date',
            'date_regularization' => 'date',
            'separation_date' => 'date',
        ];
    }

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }

    public function employmentStatus(): BelongsTo
    {
        return $this->belongsTo(EmploymentStatus::class);
    }

    public function assignments(): HasMany
    {
        return $this->hasMany(EmployeeEmploymentAssignment::class);
    }

    public function compensations(): HasMany
    {
        return $this->hasMany(EmployeeCompensation::class);
    }
}
