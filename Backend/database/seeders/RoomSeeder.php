<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Room;


class RoomSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
                Room::create(['room_number' => '1', 'room_type' => 'private', 'capacity' => 6, 'bed_price' => 6000,]);
                Room::create(['room_number' => '2', 'room_type' => 'private', 'capacity' => 6, 'bed_price' => 6000]);
                Room::create(['room_number' => '3', 'room_type' => 'private', 'capacity' => 6, 'bed_price' => 6000]);
                Room::create(['room_number' => '4', 'room_type' => 'private', 'capacity' => 4, 'bed_price' => 4000]);
                Room::create(['room_number' => '5', 'room_type' => 'private', 'capacity' => 6, 'bed_price' => 6000]);
                Room::create(['room_number' => '6', 'room_type' => 'bed_spacer', 'capacity' => 6, 'bed_price' => 1000]);
                Room::create(['room_number' => '7', 'room_type' => 'bed_spacer', 'capacity' => 6, 'bed_price' => 1000]);
                Room::create(['room_number' => '8', 'room_type' => 'bed_spacer', 'capacity' => 6, 'bed_price' => 1000]);
                Room::create(['room_number' => '9', 'room_type' => 'bed_spacer', 'capacity' => 6, 'bed_price' => 1000]);
                Room::create(['room_number' => '10', 'room_type' => 'bed_spacer', 'capacity' => 6, 'bed_price' => 1000]);
                Room::create(['room_number' => '11', 'room_type' => 'private', 'capacity' => 6, 'bed_price' => 6000]);
                Room::create(['room_number' => '12', 'room_type' => 'bed_spacer', 'capacity' => 6, 'bed_price' => 1000]);
                Room::create(['room_number' => '13', 'room_type' => 'bed_spacer', 'capacity' => 6, 'bed_price' => 1000]);
                Room::create(['room_number' => '14', 'room_type' => 'bed_spacer', 'capacity' => 6, 'bed_price' => 1000]);
                Room::create(['room_number' => '15', 'room_type' => 'bed_spacer', 'capacity' => 6, 'bed_price' => 1000]);
                Room::create(['room_number' => '16', 'room_type' => 'bed_spacer', 'capacity' => 6, 'bed_price' => 1000]);
                Room::create(['room_number' => '17', 'room_type' => 'bed_spacer', 'capacity' => 6, 'bed_price' => 1000]);
                Room::create(['room_number' => '18', 'room_type' => 'bed_spacer', 'capacity' => 6, 'bed_price' => 1000]);

    }
}
