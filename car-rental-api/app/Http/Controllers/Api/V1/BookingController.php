<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Car;
use Carbon\Carbon;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        if ($user->role === 'admin') {
            $bookings = Booking::with(['user', 'car'])->latest()->get();
        } else {
            $bookings = Booking::with('car')->where('user_id', $user->id)->latest()->get();
        }

        return response()->json([
            'success' => true,
            'data' => $bookings
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'car_id' => 'required|exists:cars,id',
            'pickup_date' => 'required|date|after_or_equal:today',
            'return_date' => 'required|date|after:pickup_date',
            'pickup_location' => 'required|string|max:255',
            'return_location' => 'required|string|max:255',
            'notes' => 'nullable|string',
        ]);

        $car = Car::findOrFail($request->car_id);

        if (!$this->checkCarAvailability($car->id, $request->pickup_date, $request->return_date)) {
            return response()->json([
                'success' => false,
                'message' => 'Car is not available for the selected dates.'
            ], 422);
        }

        $pickupDate = Carbon::parse($request->pickup_date);
        $returnDate = Carbon::parse($request->return_date);
        $totalDays = $pickupDate->diffInDays($returnDate);
        if ($totalDays == 0) $totalDays = 1;

        $totalPrice = $totalDays * $car->price_per_day;

        $booking = Booking::create([
            'user_id' => $request->user()->id,
            'car_id' => $car->id,
            'pickup_date' => $request->pickup_date,
            'return_date' => $request->return_date,
            'pickup_location' => $request->pickup_location,
            'return_location' => $request->return_location,
            'total_days' => $totalDays,
            'total_price' => $totalPrice,
            'status' => 'pending',
            'notes' => $request->notes,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Booking created successfully',
            'data' => $booking
        ], 201);
    }

    public function show($id, Request $request)
    {
        $booking = Booking::with(['user', 'car', 'payment'])->findOrFail($id);

        // Check if user is admin or owns the booking
        if ($request->user()->role !== 'admin' && $booking->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        return response()->json([
            'success' => true,
            'data' => $booking
        ]);
    }

    public function updateStatus(Request $request, $id)
    {
        $booking = Booking::findOrFail($id);
        $user = $request->user();

        $request->validate([
            'status' => 'required|in:pending,confirmed,active,completed,cancelled'
        ]);

        // Customer can only cancel if pending
        if ($user->role !== 'admin') {
            if ($request->status !== 'cancelled' || $booking->status !== 'pending') {
                return response()->json([
                    'success' => false,
                    'message' => 'Unauthorized status update.'
                ], 403);
            }
            if ($booking->user_id !== $user->id) {
                return response()->json([
                    'success' => false,
                    'message' => 'Unauthorized'
                ], 403);
            }
        }

        $booking->update(['status' => $request->status]);

        return response()->json([
            'success' => true,
            'message' => 'Booking status updated successfully',
            'data' => $booking
        ]);
    }

    public function checkAvailability(Request $request)
    {
        $request->validate([
            'car_id' => 'required|exists:cars,id',
            'pickup_date' => 'required|date',
            'return_date' => 'required|date|after:pickup_date',
        ]);

        $available = $this->checkCarAvailability(
            $request->car_id,
            $request->pickup_date,
            $request->return_date
        );

        return response()->json([
            'success' => true,
            'available' => $available
        ]);
    }

    private function checkCarAvailability($carId, $pickupDate, $returnDate)
    {
        return !Booking::where('car_id', $carId)
            ->where('status', '!=', 'cancelled')
            ->where(function ($query) use ($pickupDate, $returnDate) {
                $query->where(function ($q) use ($pickupDate, $returnDate) {
                    $q->where('pickup_date', '<=', $pickupDate)
                      ->where('return_date', '>=', $pickupDate);
                })->orWhere(function ($q) use ($pickupDate, $returnDate) {
                    $q->where('pickup_date', '<=', $returnDate)
                      ->where('return_date', '>=', $returnDate);
                })->orWhere(function ($q) use ($pickupDate, $returnDate) {
                    $q->where('pickup_date', '>=', $pickupDate)
                      ->where('return_date', '<=', $returnDate);
                });
            })
            ->exists();
    }
}
