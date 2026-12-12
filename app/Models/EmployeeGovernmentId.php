<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EmployeeGovernmentId extends Model
{
    protected $fillable = [
        'employee_id',
        'sss_number',
        'philhealth_number',
        'pagibig_number',
        'tin',
    ];

    // Connects this government ID record to its employee.
    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }

    // Automatically encrypt government ID numbers when saving and decrypt when retrieving.
    protected function casts(): array
    {
        return [
            'sss_number' => 'encrypted',
            'philhealth_number' => 'encrypted',
            'pagibig_number' => 'encrypted',
            'tin' => 'encrypted',
        ];
    }

}
