<?php

use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\UserController;
use App\Http\Controllers\Api\V1\CarController;
use App\Http\Controllers\Api\V1\CategoryController;
use App\Http\Controllers\Api\V1\LocationController;
use App\Http\Controllers\Api\V1\BookingController;
use App\Http\Controllers\Api\V1\PaymentController;
use App\Http\Controllers\Api\V1\ReviewController;
use App\Http\Controllers\Api\V1\StatsController;
use App\Http\Middleware\AdminMiddleware;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    // Public auth routes
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    // Protected routes
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/me', [AuthController::class, 'me']);
        Route::put('/profile', [UserController::class, 'updateProfile']);

        // Bookings
        Route::get('/bookings', [BookingController::class, 'index']);
        Route::post('/bookings', [BookingController::class, 'store']);
        Route::get('/bookings/{id}', [BookingController::class, 'show']);
        Route::put('/bookings/{id}/status', [BookingController::class, 'updateStatus']);

        // Payments
        Route::post('/payments/initiate', [PaymentController::class, 'initiate']);
        Route::post('/payments/confirm', [PaymentController::class, 'confirm']);

        // Reviews
        Route::post('/reviews', [ReviewController::class, 'store']);

        // Admin only routes
        Route::middleware(AdminMiddleware::class)->group(function () {
            Route::apiResource('users', UserController::class)->except(['store']);
            Route::post('/cars', [CarController::class, 'store']);
            Route::put('/cars/{car}', [CarController::class, 'update']);
            Route::delete('/cars/{car}', [CarController::class, 'destroy']);
            Route::post('/cars/{car}/images', [CarController::class, 'uploadImages']);
            Route::delete('/cars/{car}/images/{image}', [CarController::class, 'deleteImage']);

            Route::apiResource('categories', CategoryController::class);
            Route::get('/locations/all', [LocationController::class, 'all']);
            Route::apiResource('locations', LocationController::class);

            Route::get('/admin/payments', [PaymentController::class, 'index']);
            Route::get('/admin/payments/{id}', [PaymentController::class, 'show']);

            Route::delete('/reviews/{id}', [ReviewController::class, 'destroy']);

            Route::get('/admin/stats/overview', [StatsController::class, 'overview']);
            Route::get('/admin/stats/revenue', [StatsController::class, 'revenue']);
            Route::get('/admin/stats/popular-cars', [StatsController::class, 'popularCars']);
        });
    });

    // Public routes
    Route::get('/cars', [CarController::class, 'index']);
    Route::get('/cars/{car}', [CarController::class, 'show']);
    Route::get('/categories', [CategoryController::class, 'index']);
    Route::get('/locations', [LocationController::class, 'index']);
    Route::get('/check-availability', [BookingController::class, 'checkAvailability']);
    Route::get('/cars/{id}/reviews', [ReviewController::class, 'getCarReviews']);
});
