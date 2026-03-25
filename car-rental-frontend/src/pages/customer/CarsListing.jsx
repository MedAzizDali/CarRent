import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import api from '../../api/axios';
import { Filter, Star, Search, SlidersHorizontal, ChevronRight, X } from 'lucide-react';

const CarsListing = () => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();
    const [showFilters, setShowFilters] = useState(false);

    // Filter states
    const [category, setCategory] = useState(searchParams.get('category') || '');
    const [minPrice, setMinPrice] = useState(searchParams.get('min_price') || '');
    const [maxPrice, setMaxPrice] = useState(searchParams.get('max_price') || '');
    const [seats, setSeats] = useState(searchParams.get('seats') || '');

    useEffect(() => {
        const fetchCars = async () => {
            setLoading(true);
            try {
                const params = new URLSearchParams(searchParams);
                const response = await api.get(`/cars?${params.toString()}`);
                setCars(response.data.data.data);
            } catch (error) {
                console.error("Error fetching cars", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCars();
    }, [searchParams]);

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        const params = {};
        if (category) params.category = category;
        if (minPrice) params.min_price = minPrice;
        if (maxPrice) params.max_price = maxPrice;
        if (seats) params.seats = seats;
        setSearchParams(params);
        setShowFilters(false);
    };

    const clearFilters = () => {
        setCategory('');
        setMinPrice('');
        setMaxPrice('');
        setSeats('');
        setSearchParams({});
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900">Explore Vehicles</h1>
                        <p className="mt-2 text-gray-500">Discover over {cars.length} available vehicles</p>
                    </div>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="md:hidden flex items-center bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm font-semibold shadow-sm hover:bg-gray-50"
                    >
                        <SlidersHorizontal className="mr-2 w-4 h-4" /> Filters
                    </button>
                </div>

                <div className="flex flex-col lg:grid lg:grid-cols-4 lg:gap-8">
                    {/* Filter Sidebar */}
                    <div className={`lg:col-span-1 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm h-fit space-y-8 ${showFilters ? 'fixed inset-0 z-50 overflow-y-auto' : 'hidden md:block'}`}>
                        <div className="flex justify-between items-center mb-6 lg:hidden">
                            <h2 className="text-xl font-bold">Filters</h2>
                            <button onClick={() => setShowFilters(false)}><X className="w-6 h-6" /></button>
                        </div>

                        <form onSubmit={handleFilterSubmit} className="space-y-8">
                            <div>
                                <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Vehicle Type</h3>
                                <div className="space-y-3">
                                    {['economy', 'standard', 'luxury', 'SUV', 'van'].map((cat) => (
                                        <label key={cat} className="flex items-center cursor-pointer group">
                                            <input
                                                type="radio"
                                                name="category"
                                                className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                                value={cat}
                                                checked={category === cat}
                                                onChange={(e) => setCategory(e.target.value)}
                                            />
                                            <span className="ml-3 text-gray-600 group-hover:text-blue-600 transition-colors capitalize">{cat}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Seats</h3>
                                <select
                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    value={seats}
                                    onChange={(e) => setSeats(e.target.value)}
                                >
                                    <option value="">Any Capacity</option>
                                    <option value="2">2+ Seats</option>
                                    <option value="4">4+ Seats</option>
                                    <option value="5">5+ Seats</option>
                                    <option value="7">7+ Seats</option>
                                </select>
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Price per Day</h3>
                                <div className="flex items-center space-x-2">
                                    <input
                                        type="number"
                                        placeholder="Min"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm"
                                        value={minPrice}
                                        onChange={(e) => setMinPrice(e.target.value)}
                                    />
                                    <span className="text-gray-400">-</span>
                                    <input
                                        type="number"
                                        placeholder="Max"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm"
                                        value={maxPrice}
                                        onChange={(e) => setMaxPrice(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="pt-4 space-y-3">
                                <button
                                    type="submit"
                                    className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
                                >
                                    Apply Filters
                                </button>
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="w-full bg-white border border-gray-200 text-gray-600 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors"
                                >
                                    Clear All
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        {loading ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="animate-pulse bg-gray-200 h-96 rounded-2xl"></div>
                                ))}
                            </div>
                        ) : cars.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                {cars.map((car) => (
                                    <div key={car.id} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                                        <div className="relative aspect-video overflow-hidden bg-gray-100">
                                            <img
                                                src={car.main_image ? `http://localhost:8000/storage/${car.main_image}` : 'https://via.placeholder.com/400x300?text=Car'}
                                                alt={`${car.brand} ${car.model}`}
                                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                            />
                                            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-900 shadow-sm capitalize">
                                                {car.category}
                                            </div>
                                        </div>
                                        <div className="p-6 flex flex-col flex-grow">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                                                        {car.brand} {car.model}
                                                    </h3>
                                                    <p className="text-sm text-gray-400 font-medium">{car.year} • {car.fuel_type}</p>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-blue-600 font-bold text-xl">${car.price_per_day}</span>
                                                    <p className="text-gray-400 text-xs font-normal">/day</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center text-gray-500 text-xs space-x-4 mt-4 mb-6">
                                                <span className="flex items-center"><Star className="w-3 h-3 text-yellow-400 fill-current mr-1" /> 4.9</span>
                                                <span>• {car.transmission === 'auto' ? 'Automatic' : 'Manual'}</span>
                                                <span>• {car.seats} Seats</span>
                                            </div>
                                            <div className="mt-auto">
                                                <Link
                                                    to={`/cars/${car.id}`}
                                                    className="w-full inline-flex justify-center items-center px-4 py-3 border-2 border-blue-600 rounded-xl text-sm font-bold text-blue-600 hover:bg-blue-600 hover:text-white transition-all active:scale-95 focus:outline-none"
                                                >
                                                    View Details
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-20 px-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                                <div className="bg-gray-50 p-6 rounded-full mb-6">
                                    <Search className="w-12 h-12 text-gray-400" />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">No cars found</h2>
                                <p className="text-gray-500 text-center max-w-sm mb-8">We couldn't find any vehicles matching your current filters. Try adjusting your search criteria.</p>
                                <button
                                    onClick={clearFilters}
                                    className="bg-blue-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-700 transition-colors"
                                >
                                    View All Vehicles
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-white py-8 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="font-bold text-xl text-blue-600">CarRental</div>
                    <div className="text-gray-400 text-xs">
                        &copy; {new Date().getFullYear()} CarRental Inc. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default CarsListing;
