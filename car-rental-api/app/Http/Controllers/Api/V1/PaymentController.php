<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Payment;
use Illuminate\Http\Request;
use Carbon\Carbon;

class PaymentController extends Controller
{
    public function initiate(Request $request)
    {
        $request->validate([
            'booking_id' => 'required|exists:bookings,id'
        ]);

        $booking = Booking::findOrFail($request->booking_id);

        if ($booking->user_id !== $request->user()->id && $request->user()->role !== 'admin') {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        // Mock Stripe Payment Intent
        $paymentIntent = [
            'id' => 'pi_' . bin2hex(random_bytes(10)),
            'client_secret' => 'pi_secret_' . bin2hex(random_bytes(15)),
            'amount' => $booking->total_price * 100, // Stripe expects cents
            'currency' => 'usd',
            'status' => 'requires_payment_method'
        ];

        return response()->json([
            'success' => true,
            'data' => [
                'payment_intent' => $paymentIntent,
                'booking' => $booking
            ]
        ]);
    }

    public function confirm(Request $request)
    {
        $request->validate([
            'booking_id' => 'required|exists:bookings,id',
            'transaction_id' => 'required|string',
            'payment_method' => 'required|string',
        ]);

        $booking = Booking::findOrFail($request->booking_id);

        if ($booking->user_id !== $request->user()->id && $request->user()->role !== 'admin') {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        $payment = Payment::create([
            'booking_id' => $booking->id,
            'user_id' => $booking->user_id,
            'amount' => $booking->total_price,
            'payment_method' => $request->payment_method,
            'transaction_id' => $request->transaction_id,
            'status' => 'paid',
            'paid_at' => now(),
        ]);

        $booking->update(['status' => 'confirmed']);

        return response()->json([
            'success' => true,
            'message' => 'Payment confirmed and booking updated successfully',
            'data' => $payment
        ]);
    }

    public function index(Request $request)
    {
        if ($request->user()->role !== 'admin') {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        $payments = Payment::with(['user', 'booking.car'])->latest()->get();

        return response()->json([
            'success' => true,
            'data' => $payments
        ]);
    }

    public function show($id, Request $request)
    {
        $payment = Payment::with(['user', 'booking.car'])->findOrFail($id);

        if ($request->user()->role !== 'admin' && $payment->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        return response()->json([
            'success' => true,
            'data' => $payment
        ]);
    }
}
