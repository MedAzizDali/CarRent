import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import { Car, ShieldCheck, CreditCard, ChevronRight, Star } from 'lucide-react';

const Home = () => {
    const [featuredCars, setFeaturedCars] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const response = await api.get('/cars?limit=3');
                setFeaturedCars(response.data.data.data.slice(0, 3));
            } catch (error) {
                console.error("Error fetching featured cars", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCars();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            {/* Hero Section */}
            <div className="relative bg-white pt-16 pb-32 overflow-hidden border-b border-gray-100">
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:grid lg:grid-cols-12 lg:gap-8">
                        <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left lg:flex lg:flex-col lg:justify-center">
                            <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                                <span className="block xl:inline">Premium car rental</span>{' '}
                                <span className="block text-blue-600 xl:inline">for your next trip.</span>
                            </h1>
                            <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl">
                                Explore a wide range of vehicles, from luxury sedans to spacious SUVs. Book instantly with transparent pricing and flexible pickup options.
                            </p>
                            <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0">
                                <Link
                                    to="/cars"
                                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                >
                                    Rent a Car
                                    <ChevronRight className="ml-2 w-5 h-5" />
                                </Link>
                            </div>
                        </div>
                        <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
                            <div className="relative mx-auto w-full rounded-lg shadow-2xl lg:max-w-md overflow-hidden transform hover:scale-105 transition-transform duration-300">
                                <img
                                    className="w-full object-cover"
                                    src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
                                    alt="Luxury Car"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-24 bg-gray-50 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-base font-semibold text-blue-600 tracking-wide uppercase">Why choose us</h2>
                        <p className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">The smarter way to rent a car</p>
                    </div>

                    <div className="mt-20">
                        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
                            <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                                    <Car className="h-8 w-8" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">Wide Selection</h3>
                                <p className="mt-2 text-gray-500 text-base">Choose from over 50+ models, including economy, luxury, and SUVs.</p>
                            </div>
                            <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                                    <ShieldCheck className="h-8 w-8" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">Fully Insured</h3>
                                <p className="mt-2 text-gray-500 text-base">All our rentals come with comprehensive insurance coverage for your peace of mind.</p>
                            </div>
                            <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                                    <CreditCard className="h-8 w-8" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">Secure Payments</h3>
                                <p className="mt-2 text-gray-500 text-base">Quick and secure online booking process with major payment methods accepted.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Cars Section */}
            <div className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-extrabold text-gray-900">Featured Vehicles</h2>
                            <p className="mt-2 text-lg text-gray-500">Pick the perfect companion for your journey</p>
                        </div>
                        <Link to="/cars" className="text-blue-600 font-semibold hover:text-blue-700 flex items-center">
                            View All Cars <ChevronRight className="ml-1 w-5 h-5" />
                        </Link>
                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="animate-pulse bg-gray-200 h-80 rounded-xl"></div>
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {featuredCars.map((car) => (
                                <div key={car.id} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                                    <div className="relative aspect-video overflow-hidden bg-gray-100">
                                        <img
                                            src={car.main_image ? `http://localhost:8000/storage/${car.main_image}` : 'https://via.placeholder.com/400x300?text=Car'}
                                            alt={`${car.brand} ${car.model}`}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-gray-900 shadow-sm capitalize">
                                            {car.category}
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col flex-grow">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-xl font-bold text-gray-900">{car.brand} {car.model}</h3>
                                            <span className="text-blue-600 font-bold text-xl">${car.price_per_day}<span className="text-gray-400 text-sm font-normal">/day</span></span>
                                        </div>
                                        <div className="flex items-center text-gray-500 text-sm space-x-4 mb-6">
                                            <span className="flex items-center"><Star className="w-4 h-4 text-yellow-400 fill-current mr-1" /> 4.9</span>
                                            <span>• {car.transmission === 'auto' ? 'Automatic' : 'Manual'}</span>
                                            <span>• {car.seats} Seats</span>
                                        </div>
                                        <div className="mt-auto">
                                            <Link
                                                to={`/cars/${car.id}`}
                                                className="w-full inline-flex justify-center items-center px-4 py-2 border border-blue-600 rounded-lg text-sm font-semibold text-blue-600 hover:bg-blue-600 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                            >
                                                Book Now
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-blue-600 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-6">Ready to hit the road?</h2>
                    <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">Join thousands of happy travelers who rent from us every month.</p>
                    <Link
                        to="/register"
                        className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-bold rounded-full text-blue-600 bg-white hover:bg-gray-100 shadow-xl"
                    >
                        Create Account Now
                    </Link>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-white py-12 border-t border-gray-100 mt-auto">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="font-bold text-2xl text-blue-600 mb-4 md:mb-0">CarRental</div>
                        <div className="flex space-x-8 text-gray-500 text-sm">
                            <Link to="/" className="hover:text-blue-600">Home</Link>
                            <Link to="/cars" className="hover:text-blue-600">Browse Cars</Link>
                            <Link to="/login" className="hover:text-blue-600">Sign In</Link>
                            <Link to="/register" className="hover:text-blue-600">Register</Link>
                        </div>
                    </div>
                    <div className="mt-8 text-center text-gray-400 text-xs">
                        &copy; {new Date().getFullYear()} CarRental Inc. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
