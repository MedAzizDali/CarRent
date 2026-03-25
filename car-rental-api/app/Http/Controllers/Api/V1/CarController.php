<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Car;
use App\Models\CarImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Intervention\Image\Laravel\Facades\Image;

class CarController extends Controller
{
    public function index(Request $request)
    {
        $query = Car::where('is_available', true);

        if ($request->has('category')) {
            $query->where('category', $request->category);
        }

        if ($request->has('seats')) {
            $query->where('seats', '>=', $request->seats);
        }

        if ($request->has('min_price')) {
            $query->where('price_per_day', '>=', $request->min_price);
        }

        if ($request->has('max_price')) {
            $query->where('price_per_day', '<=', $request->max_price);
        }

        $cars = $query->with('images')->latest()->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $cars
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'brand' => 'required|string|max:255',
            'model' => 'required|string|max:255',
            'year' => 'required|integer|min:1900|max:' . (date('Y') + 1),
            'color' => 'required|string|max:50',
            'plate_number' => 'required|string|unique:cars',
            'category' => 'required|in:economy,standard,luxury,SUV,van',
            'seats' => 'required|integer|min:1',
            'transmission' => 'required|in:auto,manual',
            'fuel_type' => 'required|string',
            'price_per_day' => 'required|numeric|min:0',
            'description' => 'nullable|string',
            'main_image' => 'nullable|image|max:2048',
        ]);

        $data = $request->all();

        if ($request->hasFile('main_image')) {
            $image = $request->file('main_image');
            $filename = time() . '.' . $image->getClientOriginalExtension();
            $path = 'cars/' . $filename;

            $img = Image::read($image->getRealPath());
            $img->scale(width: 1200);

            Storage::disk('public')->put($path, (string) $img->encode());
            $data['main_image'] = $path;
        }

        $car = Car::create($data);

        return response()->json([
            'success' => true,
            'message' => 'Car created successfully',
            'data' => $car
        ], 201);
    }

    public function show($id)
    {
        $car = Car::with(['images', 'reviews.user'])->findOrFail($id);
        return response()->json([
            'success' => true,
            'data' => $car
        ]);
    }

    public function update(Request $request, $id)
    {
        $car = Car::findOrFail($id);

        $request->validate([
            'brand' => 'required|string|max:255',
            'model' => 'required|string|max:255',
            'year' => 'required|integer|min:1900|max:' . (date('Y') + 1),
            'color' => 'required|string|max:50',
            'plate_number' => 'required|string|unique:cars,plate_number,' . $id,
            'category' => 'required|in:economy,standard,luxury,SUV,van',
            'seats' => 'required|integer|min:1',
            'transmission' => 'required|in:auto,manual',
            'fuel_type' => 'required|string',
            'price_per_day' => 'required|numeric|min:0',
            'description' => 'nullable|string',
            'is_available' => 'boolean',
            'main_image' => 'nullable|image|max:2048',
        ]);

        $data = $request->all();

        if ($request->hasFile('main_image')) {
            if ($car->main_image) {
                Storage::disk('public')->delete($car->main_image);
            }
            $image = $request->file('main_image');
            $filename = time() . '.' . $image->getClientOriginalExtension();
            $path = 'cars/' . $filename;

            $img = Image::read($image->getRealPath());
            $img->scale(width: 1200);

            Storage::disk('public')->put($path, (string) $img->encode());
            $data['main_image'] = $path;
        }

        $car->update($data);

        return response()->json([
            'success' => true,
            'message' => 'Car updated successfully',
            'data' => $car
        ]);
    }

    public function destroy($id)
    {
        $car = Car::findOrFail($id);
        if ($car->main_image) {
            Storage::disk('public')->delete($car->main_image);
        }
        foreach ($car->images as $image) {
            Storage::disk('public')->delete($image->image_path);
        }
        $car->delete();

        return response()->json([
            'success' => true,
            'message' => 'Car deleted successfully'
        ]);
    }

    public function uploadImages(Request $request, $id)
    {
        $car = Car::findOrFail($id);
        $request->validate([
            'images.*' => 'required|image|max:2048',
        ]);

        $uploadedImages = [];
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $image) {
                $filename = time() . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
                $path = 'cars/gallery/' . $filename;

                $img = Image::read($image->getRealPath());
                $img->scale(width: 1200);

                Storage::disk('public')->put($path, (string) $img->encode());

                $carImage = CarImage::create([
                    'car_id' => $car->id,
                    'image_path' => $path
                ]);
                $uploadedImages[] = $carImage;
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Images uploaded successfully',
            'data' => $uploadedImages
        ]);
    }

    public function deleteImage($carId, $imageId)
    {
        $image = CarImage::where('car_id', $carId)->findOrFail($imageId);
        Storage::disk('public')->delete($image->image_path);
        $image->delete();

        return response()->json([
            'success' => true,
            'message' => 'Image deleted successfully'
        ]);
    }
}
