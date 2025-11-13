<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\User;

class Room extends Model
{
    use HasFactory;

    protected $fillable = [
        'full_name',
        'room_number', 
        'room_type', 
        'capacity', 
        'bed_price', 
        'is_available'
    ];

    // Append a dynamic attribute
    protected $appends = ['available_beds'];

    // Calculate available beds
    public function getAvailableBedsAttribute()
    {
        $occupied = Tenant::where('room_number', $this->room_number)
                      ->where('status', 'active')
                        ->count();

        return max(0, $this->capacity - $occupied);
    }
}
