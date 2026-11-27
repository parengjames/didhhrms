<?php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class TaxStatus extends Model
{
    protected $fillable = [
        'name',
        'description',
    ];

    public function compensations(): HasMany
    {
        return $this->hasMany(EmployeeCompensation::class);
    }
}