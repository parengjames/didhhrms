<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Employee extends Model
{
    protected $fillable = [
        'employee_id',
        'first_name',
        'middle_name',
        'last_name',
        'picture',
        'gender_id',
        'civil_status_id',
        'nationality_id',
        'religion',
        'date_of_birth',
        'place_of_birth',
        'contact_number',
        'email',
        'record_status',
        'employee_status_id',
    ];

    protected function casts(): array
    {
        return [
            'date_of_birth' => 'date',
        ];
    }

    public function gender(): BelongsTo
    {
        return $this->belongsTo(Gender::class);
    }

    public function civilStatus(): BelongsTo
    {
        return $this->belongsTo(CivilStatus::class);
    }

    public function nationality(): BelongsTo
    {
        return $this->belongsTo(Nationality::class);
    }

    public function addresses(): HasMany
    {
        return $this->hasMany(EmployeeAddress::class);
    }

    public function governmentIds(): HasOne
    {
        return $this->hasOne(EmployeeGovernmentId::class);
    }

    public function bankAccounts(): HasMany
    {
        return $this->hasMany(EmployeeBankAccount::class);
    }

    public function employments(): HasMany
    {
        return $this->hasMany(EmployeeEmployment::class);
    }

    public function user(): HasOne
    {
        return $this->hasOne(User::class);
    }

    public function employeeStatus(): BelongsTo
    {
        return $this->belongsTo(EmployeeStatus::class);
    }

    public function emergencyContacts(): HasMany
    {
        return $this->hasMany(EmployeeEmergencyContact::class);
    }
    // Retrieve all documents uploaded for this employee.
    public function files(): HasMany
    {
        return $this->hasMany(EmployeeFile::class);
    }
}
