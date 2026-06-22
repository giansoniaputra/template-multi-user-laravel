<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role_id',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function role()
    {
        return $this->belongsTo(Role::class);
    }

    public function hasPermission($permissionName): bool
    {
        // Handle old string-based role system for backward compatibility
        if (isset($this->attributes['role']) && is_string($this->attributes['role'])) {
            // For ADMIN, grant all permissions
            if ($this->attributes['role'] === 'ADMIN') {
                return true;
            }
            // For other roles, check specific permissions
            $role = Role::where('name', $this->attributes['role'])->first();
            if ($role) {
                return $role->hasPermission($permissionName);
            }
            return false;
        }
        
        // New role_id-based system
        if (!$this->role) {
            return false;
        }
        return $this->role->hasPermission($permissionName);
    }

    public function hasRole($roleName): bool
    {
        // Handle old string-based role system
        if (isset($this->attributes['role']) && is_string($this->attributes['role'])) {
            return $this->attributes['role'] === $roleName;
        }
        
        // New role_id-based system
        return $this->role && $this->role->name === $roleName;
    }
}
