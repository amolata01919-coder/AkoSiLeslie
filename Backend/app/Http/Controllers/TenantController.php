<?php  

namespace App\Http\Controllers;

use App\Models\Room;
use App\Models\Tenant;
use Illuminate\Http\Request;

class TenantController extends Controller
{
    // List all tenants with related room info
    public function index()
    {
        $tenants = Tenant::all()->map(function ($tenant) {
            // Get room based on tenant's room_number
            $room = Room::where('room_number', $tenant->room_number)->first();

            return [
                'id' => $tenant->id,
                'full_name' => $tenant->full_name,
                'room_number' => $tenant->room_number,
                'room_type' => $room ? $room->room_type : null,
                'is_paid' => $tenant->is_paid ?? false,
                'status' => $tenant->status,
            ];
        });

        return response()->json($tenants);
    }

    // Approve tenant (set status to active)
    public function approve($id)
    {
        $tenant = Tenant::findOrFail($id);
        $tenant->status = 'active';
        $tenant->save();

        return response()->json($tenant);
    }

    // Reject tenant (set status to inactive)
    public function reject($id)
    {
        $tenant = Tenant::findOrFail($id);
        $tenant->status = 'inactive';
        $tenant->save();

        return response()->json($tenant);
    }

    // Update tenant
    public function update(Request $request, $id)
    {
        $tenant = Tenant::findOrFail($id);

        // Update fields (adjust field names to match your table)
        $tenant->update($request->only(['full_name', 'room_number', 'is_paid', 'status']));

        return response()->json($tenant);
    }

    // Delete tenant
    public function destroy($id)
    {
        $tenant = Tenant::findOrFail($id);
        $tenant->delete();

        return response()->json(null, 204);
    }
}
