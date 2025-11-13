<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    // Login
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
            'favorite_color' => 'nullable|string', // optional for tenants
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid credentials'
            ], 401);
        }

        // Tenant: check if approved
        if ($user->role === 'user' && $user->status !== 'approved') {
            return response()->json([
                'success' => false,
                'message' => 'Your account is not approved yet.'
            ], 403);
        }

        // Admin/staff: check auth_word
        if (in_array($user->role, ['admin', 'staff'])) {

            // Step 1: Auth word not provided yet
            if (!$request->favorite_color) {
                return response()->json([
                    'success' => true,
                    'requires_favorite_color' => true,
                    'message' => 'Authentication word required for admin/staff',
                    'user' => [
                        'id' => $user->id,
                        'name' => $user->name,
                        'email' => $user->email,
                        'role' => $user->role
                    ]
                ]);
            }

            // Step 2: Verify provided auth_word
            if ($request->favorite_color!== $user->favorite_color) {
                return response()->json([
                    'success' => false,
                    'message' => 'Authentication word is incorrect'
                ], 401);
            }
        }

        // Tenant login or admin/staff with correct auth_word
        return response()->json([
            'success' => true,
            'requires_favorite_color' => false,
            'message' => 'Login successful',
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role
            ]
        ]);
    }

    // Tenant Registration
   public function register(Request $request)
{
    // ✅ Validate the request and store the clean data in $validated
    $validated = $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email|unique:users,email',
        'room_number' => 'required|exists:rooms,id',
        'password' => 'required|min:6|confirmed',
        'agree_terms' => 'accepted', // ✅ must be checked
    ], [
        'agree_terms.accepted' => 'You must agree to the Terms and Conditions.',
    ]);

    // ✅ Create the tenant
    $user = User::create([
        'name' => $validated['name'],
        'email' => $validated['email'],
        'password' => Hash::make($validated['password']),
        'role' => 'tenant',
        'is_approved' => false, // admin approval pending
        'room_number' => $validated['room_number'],
        'agree_terms' => true, // store consent
    ]);

    return response()->json([
        'success' => true,
        'message' => 'Registration submitted. Waiting for admin approval.',
        'user' => $user,
    ], 201);
}
}