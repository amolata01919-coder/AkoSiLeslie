<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    // List all payments
    public function index()
    {
        return response()->json(Payment::with(['tenant', 'room'])->get());
    }

    // Add payment
    public function store(Request $request)
    {
        $request->validate([
            'tenant_id' => 'required|exists:users,id',
            'room_number' => 'nullable|exists:rooms,id',
            'amount' => 'required|numeric',
            'status' => 'nullable|in:pending,paid',
        ]);

        $payment = Payment::create($request->all());

        return response()->json($payment, 201);
    }

    // Update payment status (mark as paid/unpaid)
    public function updateStatus(Request $request, $id)
    {
        $payment = Payment::findOrFail($id);

        $request->validate([
            'status' => 'required|in:pending,paid',
        ]);

        $payment->status = $request->status;
        $payment->save();

        return response()->json($payment);
    }

    // Delete payment
    public function destroy($id)
    {
        Payment::findOrFail($id)->delete();
        return response()->json(null, 204);
    }
}
