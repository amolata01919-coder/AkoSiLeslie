<?php

namespace App\Http\Controllers;

use App\Models\Room;
use Illuminate\Http\Request;

class RoomController extends Controller
{
    public function index()
    {
        return response()->json(Room::all());
    }

    public function store(Request $request)
    {
        $room = Room::create($request->only(['room_number', 'room_type']));
        return response()->json($room, 201);
    }

    public function show($id)
    {
        $room = Room::findOrFail($id);
        return response()->json($room);
    }

   public function update(Request $request, $id)
{
    $room = Room::findOrFail($id);

    $room->room_number = $request->room_number;
    $room->room_type = $request->room_type;
    $room->capacity = $request->capacity;
    $room->bed_price = $request->bed_price;

    $room->save();

    return response()->json($room);
}

    public function destroy($id)
    {
        $room = Room::findOrFail($id);
        $room->delete();
        return response()->json(null, 204);
    }
}
