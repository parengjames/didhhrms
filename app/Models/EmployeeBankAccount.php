<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EmployeeBankAccount extends Model
{
    // Allow employee bank account fields to be saved.
    protected $fillable = [
        'employee_id',
        'bank_name',
        'bank_account_number',
        'bank_account_status',
        'is_primary',
    ];

    // Automatically encrypt the account number and cast the primary flag to boolean.
    protected function casts(): array
    {
        return [
            'bank_account_number' => 'encrypted',
            'is_primary' => 'boolean',
        ];
    }

    // Connect this bank account record to its employee.
    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }
}
