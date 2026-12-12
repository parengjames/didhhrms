<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class EmployeeCompensation extends Model
{
    // Explicitly define the database table name.
    protected $table = 'employee_compensations';

    // Allow compensation and fixed allowance fields to be saved.
    protected $fillable = [
        'employee_employment_id',
        'salary_type_id',
        'basic_salary',
        'tax_status_id',
        'rice_allowance',
        'transpo_allowance',
        'meal_allowance',
        'de_minimis_allowance',
        'effective_from',
        'effective_to',
    ];

    // Cast monetary values to two decimal places and dates to date objects.
    protected function casts(): array
    {
        return [
            'basic_salary' => 'decimal:2',
            'rice_allowance' => 'decimal:2',
            'transpo_allowance' => 'decimal:2',
            'meal_allowance' => 'decimal:2',
            'de_minimis_allowance' => 'decimal:2',
            'effective_from' => 'date',
            'effective_to' => 'date',
        ];
    }

    // Connect this compensation record to its employment record.
    public function employment(): BelongsTo
    {
        return $this->belongsTo(EmployeeEmployment::class, 'employee_employment_id');
    }

    // Connect this compensation record to its salary type.
    public function salaryType(): BelongsTo
    {
        return $this->belongsTo(SalaryType::class);
    }

    // Connect this compensation record to its tax status.
    public function taxStatus(): BelongsTo
    {
        return $this->belongsTo(TaxStatus::class);
    }

    // Retain the existing allowance relationship.
    public function allowances(): HasMany
    {
        return $this->hasMany(EmployeeAllowance::class);
    }
}