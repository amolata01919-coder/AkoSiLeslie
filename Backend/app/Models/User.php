<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    public function payments() { return $this->hasMany(Payment::class); }
public function reports() { return $this->hasMany(Report::class); }
public function reminders() { return $this->hasMany(Reminder::class); }

    use HasApiTokens, Notifiable;

    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',  // <-- add role
         'auth_word',
    ];

    // Optionally hide password and remember_token
    protected $hidden = [
        'password',
        'remember_token',
    ];
}
