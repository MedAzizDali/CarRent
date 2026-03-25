<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Car;
use App\Models\User;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class StatsController extends Controller
{
    public function overview()
    {
        $totalCars = Car::count();
        $totalBookings = Booking::count();
        $activeBookings = Booking::where('status', 'active')->count();
        $totalUsers = User::where('role', 'customer')->count();
        $totalRevenue = Payment::where('status', 'paid')->sum('amount');

        return response()->json([
            'success' => true,
            'data' => [
                'total_cars' => $totalCars,
                'total_bookings' => $totalBookings,
                'active_bookings' => $activeBookings,
                'total_users' => $totalUsers,
                'total_revenue' => $totalRevenue,
            ]
        ]);
    }

    public function revenue()
    {
        $revenue = Payment::where('status', 'paid')
            ->select(
                DB::raw('SUM(amount) as total'),
                DB::raw("DATE_FORMAT(paid_at, '%Y-%m') as month")
            )
            ->groupBy('month')
            ->orderBy('month')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $revenue
        ]);
    }

    public function popularCars()
    {
        $popularCars = Car::withCount('bookings')
            ->orderBy('bookings_count', 'desc')
            ->limit(5)
            !$popularCars = Car::withCount('bookings')
            ->orderBy('bookings_count', 'desc')
            ->limit(5)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $popularCars
        ]);
    }
}
