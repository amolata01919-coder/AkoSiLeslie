<?php


namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class RoomsTableSeeder extends Seeder
{
    public function run(): void
    {
        $now = Carbon::now();

        $rooms = [];

        // 18 single rooms, 6 tenants per room, 1k bedspacer
        for ($i = 1; $i <= 18; $i++) {
            $rooms[] = [
                'room_number' => "S{$i}",
                'room_type' => 'single',
                'capacity' => 6,
                'bed_price' => 1000,
                'is_available' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ];
        }

        // 3 private rooms, 1 tenant per room, 5k
        for ($i = 1; $i <= 3; $i++) {
            $rooms[] = [
                'room_number' => "P{$i}",
                'room_type' => 'private',
                'capacity' => 1,
                'bed_price' => 5000,
                'is_available' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ];
        }

        DB::table('rooms')->insert($rooms);
    }
}

