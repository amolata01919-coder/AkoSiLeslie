<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Tenant extends Model
{
    use HasFactory;

    protected $fillable = [
        'full_name',
        'room_number', // make sure you have this column in tenants table
        'is_paid',
        'status',
    ];

    // Add this relationship
    public function room()
    {
        return $this->belongsTo(Room::class, 'room_number');
    }
}
