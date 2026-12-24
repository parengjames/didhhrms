<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $name
 * @property string $email
 * @property Carbon|null $email_verified_at
 * @property string $password
 * @property string|null $two_factor_secret
 * @property string|null $two_factor_recovery_codes
 * @property Carbon|null $two_factor_confirmed_at
 * @property string|null $remember_token
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['name', 'email', 'password','employee_id'])]
#[Hidden(['password', 'two_factor_secret', 'two_factor_recovery_codes', 'remember_token'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    // User Roles

    public const ROLE_SUPERADMIN = 'superadmin';
    public const ROLE_HR_ADMIN = 'hr_admin';
    public const ROLE_HR_STAFF = 'hr_staff';
    public const ROLE_EMPLOYEE = 'employee';

    // Account Statuses

    public const STATUS_PENDING = 'pending';
    public const STATUS_ACTIVE = 'active';
    public const STATUS_REJECTED = 'rejected';
    public const STATUS_INACTIVE = 'inactive';
    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'approved_at' => 'datetime',
            'password' => 'hashed',
            'must_change_password' => 'boolean',
        ];
    }
    
    // Emloyee Relationship -- Get the employee associated with this user account.
    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class, 'employee_id');
    }

    //Relationships -- Get the user who approved this account.
    public function approvedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    //Role Checking --- Check if the user has one of the specified roles.
    public function hasRole(string ...$roles): bool
    {
        return in_array($this->role, $roles, true);
    }

    // Account Status Checking..... Check if the user's account is active....
    public function isActive(): bool
    {
        return $this->account_status === self::STATUS_ACTIVE;
    }

    // Check if the account is waiting for approval.......
    public function isPending(): bool
    {
        return $this->account_status === self::STATUS_PENDING;
    }
}
