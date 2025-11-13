<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Tenant;
use Illuminate\Support\Facades\Hash;

class TenantSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Tenant::create([
            'full_name' => 'Maria Leslie Janna Amolata',
            'email' => 'amolata01919@gmail.com',
            'password' => Hash::make('password'),
            'contact_number' => '09123456789',
            'room_number' => 14,
            'status' => 'active',
        ]);

        Tenant::create([
            'full_name' => 'Maria Liezel Janice Amolata',
            'email' => 'maria@gmail.com',
            'password' => Hash::make('password'),
            'contact_number' => '09998887777',
            'room_number' => 14,
            'status' => 'active',
        ]);

        Tenant::create([
            'full_name' => 'Apple Shane Espere',
            'email' => 'shane@gmail.com',
            'password' => Hash::make('password'),
            'contact_number' => '09112223333',
            'room_number' => 4,
            'status' => 'active',
        ]);
    }
}
