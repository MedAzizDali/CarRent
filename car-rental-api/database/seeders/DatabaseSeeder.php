<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Car;
use App\Models\Location;
use App\Models\Booking;
use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Admin user
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@carrental.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        // Customer user
        $customer = User::create([
            'name' => 'Test Customer',
            'email' => 'customer@test.com',
            'password' => Hash::make('password'),
            'role' => 'customer',
        ]);

        // Categories
        $categories = ['economy', 'standard', 'luxury', 'SUV', 'van'];
        foreach ($categories as $cat) {
            Category::create(['name' => ucfirst($cat)]);
        }

        // Locations
        $locs = [
            ['name' => 'Airport Terminal 1', 'address' => '123 Airport Rd', 'city' => 'New York'],
            ['name' => 'City Center Mall', 'address' => '456 Main St', 'city' => 'New York'],
            ['name' => 'Train Station', 'address' => '789 Rail Way', 'city' => 'Jersey City'],
        ];
        foreach ($locs as $loc) {
            Location::create($loc);
        }

        // Cars
        $cars = [
            ['brand' => 'Toyota', 'model' => 'Corolla', 'year' => 2022, 'color' => 'White', 'plate_number' => 'ABC-123', 'category' => 'economy', 'seats' => 5, 'transmission' => 'auto', 'fuel_type' => 'Petrol', 'price_per_day' => 45.00],
            ['brand' => 'Honda', 'model' => 'Civic', 'year' => 2021, 'color' => 'Black', 'plate_number' => 'DEF-456', 'category' => 'standard', 'seats' => 5, 'transmission' => 'auto', 'fuel_type' => 'Petrol', 'price_per_day' => 55.00],
            ['brand' => 'Mercedes', 'model' => 'S-Class', 'year' => 2023, 'color' => 'Silver', 'plate_number' => 'LUX-789', 'category' => 'luxury', 'seats' => 5, 'transmission' => 'auto', 'fuel_type' => 'Petrol', 'price_per_day' => 150.00],
            ['brand' => 'Ford', 'model' => 'Explorer', 'year' => 2022, 'color' => 'Blue', 'plate_number' => 'SUV-012', 'category' => 'SUV', 'seats' => 7, 'transmission' => 'auto', 'fuel_type' => 'Petrol', 'price_per_day' => 85.00],
            ['brand' => 'Mercedes', 'model' => 'Sprinter', 'year' => 2021, 'color' => 'White', 'plate_number' => 'VAN-345', 'category' => 'van', 'seats' => 12, 'transmission' => 'manual', 'fuel_type' => 'Diesel', 'price_per_day' => 110.00],
            ['brand' => 'Hyundai', 'model' => 'Elantra', 'year' => 2022, 'color' => 'Grey', 'plate_number' => 'GHI-678', 'category' => 'economy', 'seats' => 5, 'transmission' => 'auto', 'fuel_type' => 'Petrol', 'price_per_day' => 48.00],
            ['brand' => 'BMW', 'model' => '5 Series', 'year' => 2022, 'color' => 'Dark Blue', 'plate_number' => 'BMW-999', 'category' => 'luxury', 'seats' => 5, 'transmission' => 'auto', 'fuel_type' => 'Petrol', 'price_per_day' => 135.00],
            ['brand' => 'Jeep', 'model' => 'Wrangler', 'year' => 2023, 'color' => 'Green', 'plate_number' => 'OFF-000', 'category' => 'SUV', 'seats' => 5, 'transmission' => 'manual', 'fuel_type' => 'Petrol', 'price_per_day' => 95.00],
            ['brand' => 'Tesla', 'model' => 'Model 3', 'year' => 2023, 'color' => 'Red', 'plate_number' => 'ELE-111', 'category' => 'luxury', 'seats' => 5, 'transmission' => 'auto', 'fuel_type' => 'Electric', 'price_per_day' => 120.00],
            ['brand' => 'Kia', 'model' => 'Carnival', 'year' => 2022, 'color' => 'Silver', 'plate_number' => 'FAM-222', 'category' => 'van', 'seats' => 8, 'transmission' => 'auto', 'fuel_type' => 'Petrol', 'price_per_day' => 100.00],
        ];

        foreach ($cars as $carData) {
            Car::create($carData);
        }

        // Sample Bookings
        $car1 = Car::first();
        Booking::create([
            'user_id' => $customer->id,
            'car_id' => $car1->id,
            'pickup_date' => now()->addDays(2)->toDateString(),
            'return_date' => now()->addDays(5)->toDateString(),
            'pickup_location' => 'Airport Terminal 1',
            'return_location' => 'Airport Terminal 1',
            'total_days' => 3,
            'total_price' => $car1->price_per_day * 3,
            'status' => 'confirmed',
        ]);

        Booking::create([
            'user_id' => $customer->id,
            'car_id' => Car::skip(1)->first()->id,
            'pickup_date' => now()->subDays(10)->toDateString(),
            'return_date' => now()->subDays(7)->toDateString(),
            'pickup_location' => 'City Center Mall',
            'return_location' => 'Train Station',
            'total_days' => 3,
            'total_price' => Car::skip(1)->first()->price_per_day * 3,
            'status' => 'completed',
        ]);
    }
}
