<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class OfficialAdminStaffSeeder extends Seeder
{
    public function run()
    {
        // Admin: Landlady
        User::create([
            'name' => 'Avelina Catanio',                  // admin full name
            'email' => 'avelinacatanio@gmail.com',     // admin email
            'password' => Hash::make('admin123'),  // choose a secure password
            'role' => 'admin',
            'favorite_color' => 'blue',                 // authentication word
        ]);

        // Staff: Daughter
        User::create([
            'name' => 'Irish Mae Lloren',                  // staff full name
            'email' => 'irish@gmail.com',     // staff email
            'password' => Hash::make('staff123'),  // choose a secure password
            'role' => 'staff',
            'favorite_color' => 'green',                // authentication word
        ]);
    }
}
