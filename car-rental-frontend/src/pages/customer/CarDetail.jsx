import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import api from '../../api/axios';
import {
    Star,
    Calendar,
    ShieldCheck,
    Zap,
    Users,
    Fuel,
    Info,
    CheckCircle,
    ChevronRight,
    ArrowLeft
} from 'lucide-react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { toast } from 'react-toastify';

const CarDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [car, setCar] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    // Booking states
    const [pickupDate, setPickupDate] = useState(new Date());
    const [returnDate, setReturnDate] = useState(new Date(Date.now() + 86400000));
    const [available, setAvailable] = useState(null);
    const [checking, setChecking] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [carRes, reviewsRes] = await Promise.all([
                    api.get(`/cars/${id}`),
                    api.get(`/cars/${id}/reviews`)
                ]);
                setCar(carRes.data.data);
                setReviews(reviewsRes.data.data);
            } catch (error) {
                console.error("Error fetching car details", error);
                toast.error("Failed to load car details");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const checkAvailability = async () => {
        setChecking(true);
        try {
            const response = await api.get(`/check-availability`, {
                params: {
                    car_id: id,
                    pickup_date: pickupDate.toISOString().split('T')[0],
                    return_date: returnDate.toISOString().split('T')[0]
                }
            });
            setAvailable(response.data.available);
            if (response.data.available) {
                toast.success("Car is available for these dates!");
            } else {
                toast.error("Car is already booked for these dates.");
            }
        } catch (error) {
            toast.error("Error checking availability");
        } finally {
            setChecking(false);
        }
    };

    const handleBookNow = () => {
        if (!available) {
            checkAvailability();
            return;
        }
        navigate(`/book/${id}`, {
            state: {
                pickupDate: pickupDate.toISOString().split('T')[0],
                returnDate: returnDate.toISOString().split('T')[0]
            }
        });
    };

    if (loading) return (
        <div className="min-h-screen bg-gray-50 animate-pulse">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="h-96 bg-gray-200 rounded-3xl mb-8"></div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 h-64 bg-gray-200 rounded-3xl"></div>
                    <div className="h-64 bg-gray-200 rounded-3xl"></div>
                </div>
            </div>
        </div>
    );

    if (!car) return <div className="text-center py-20 font-bold">Car not found</div>;

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col pb-12">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
                <Link to="/cars" className="inline-flex items-center text-gray-500 hover:text-blue-600 mb-8 font-medium transition-colors">
                    <ArrowLeft className="mr-2 w-4 h-4" /> Back to Listing
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Column: Images and Details */}
                    <div className="lg:col-span-7 space-y-12">
                        {/* Image Gallery */}
                        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 p-2">
                            <div className="relative aspect-video rounded-2xl overflow-hidden group">
                                <img
                                    src={car.main_image ? `http://localhost:8000/storage/${car.main_image}` : 'https://via.placeholder.com/800x450?text=Car'}
                                    alt={`${car.brand} ${car.model}`}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute top-6 left-6 flex space-x-2">
                                    <span className="bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-sm font-bold shadow-sm capitalize">{car.category}</span>
                                    <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">Premium</span>
                                </div>
                            </div>
                            {car.images?.length > 0 && (
                                <div className="grid grid-cols-4 gap-2 mt-2">
                                    {car.images.map((img, idx) => (
                                        <div key={idx} className="aspect-video rounded-xl overflow-hidden border border-gray-100">
                                            <img src={`http://localhost:8000/storage/${img.image_path}`} className="w-full h-full object-cover" alt="" />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Description and Specs */}
                        <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100">
                            <div className="flex justify-between items-start mb-8">
                                <div>
                                    <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{car.brand} {car.model}</h1>
                                    <p className="text-gray-400 font-medium">{car.year} • {car.color}</p>
                                </div>
                                <div className="flex items-center bg-yellow-50 px-4 py-2 rounded-2xl">
                                    <Star className="w-5 h-5 text-yellow-500 fill-current mr-2" />
                                    <span className="font-bold text-gray-900">4.9 <span className="text-gray-400 font-normal">({reviews.length} reviews)</span></span>
                                </div>
                            </div>

                            <p className="text-gray-600 text-lg leading-relaxed mb-10">
                                {car.description || "The high-performance luxury car provides an exceptional driving experience with advanced technology, comfort, and style. Ideal for both business and leisure travel."}
                            </p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-gray-100">
                                <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                    <Users className="w-6 h-6 text-blue-600 mb-2" />
                                    <span className="text-xs text-gray-400 mb-1 uppercase tracking-wider font-bold">Capacity</span>
                                    <span className="font-bold text-gray-900">{car.seats} Seats</span>
                                </div>
                                <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                    <Zap className="w-6 h-6 text-blue-600 mb-2" />
                                    <span className="text-xs text-gray-400 mb-1 uppercase tracking-wider font-bold">Transmission</span>
                                    <span className="font-bold text-gray-900 capitalize">{car.transmission}</span>
                                </div>
                                <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                    <Fuel className="w-6 h-6 text-blue-600 mb-2" />
                                    <span className="text-xs text-gray-400 mb-1 uppercase tracking-wider font-bold">Fuel Type</span>
                                    <span className="font-bold text-gray-900">{car.fuel_type}</span>
                                </div>
                                <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                    <ShieldCheck className="w-6 h-6 text-blue-600 mb-2" />
                                    <span className="text-xs text-gray-400 mb-1 uppercase tracking-wider font-bold">Safety</span>
                                    <span className="font-bold text-gray-900">Top Rated</span>
                                </div>
                            </div>
                        </div>

                        {/* Reviews */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-gray-900 px-2">Customer Reviews</h2>
                            {reviews.length > 0 ? (
                                reviews.map((review) => (
                                    <div key={review.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex gap-6">
                                        <div className="h-12 w-12 rounded-full bg-blue-100 flex-shrink-0 flex items-center justify-center font-bold text-blue-600">
                                            {review.user?.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="flex items-center mb-1">
                                                <h4 className="font-bold text-gray-900 mr-3">{review.user?.name}</h4>
                                                <div className="flex">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-200'}`} />
                                                    ))}
                                                </div>
                                            </div>
                                            <p className="text-gray-500 text-sm mb-3">{new Date(review.created_at).toLocaleDateString()}</p>
                                            <p className="text-gray-600 italic">"{review.comment}"</p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100 text-center text-gray-500 italic">
                                    No reviews yet for this vehicle.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Booking Widget */}
                    <div className="lg:col-span-5">
                        <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 sticky top-8">
                            <div className="flex justify-between items-center mb-10 pb-6 border-b border-gray-100">
                                <div>
                                    <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Price</p>
                                    <span className="text-3xl font-extrabold text-blue-600">${car.price_per_day}</span>
                                    <span className="text-gray-400 font-normal"> /day</span>
                                </div>
                                <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-sm font-bold flex items-center">
                                    <Zap className="w-4 h-4 mr-2" /> Best Deal
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-3 ml-1 uppercase tracking-wider">Pickup Date</label>
                                    <div className="relative">
                                        <DatePicker
                                            selected={pickupDate}
                                            onChange={(date) => { setPickupDate(date); setAvailable(null); }}
                                            selectsStart
                                            startDate={pickupDate}
                                            endDate={returnDate}
                                            minDate={new Date()}
                                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-12 py-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm"
                                        />
                                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-3 ml-1 uppercase tracking-wider">Return Date</label>
                                    <div className="relative">
                                        <DatePicker
                                            selected={returnDate}
                                            onChange={(date) => { setReturnDate(date); setAvailable(null); }}
                                            selectsEnd
                                            startDate={pickupDate}
                                            endDate={returnDate}
                                            minDate={pickupDate}
                                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-12 py-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm"
                                        />
                                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    </div>
                                </div>

                                <div className="pt-4">
                                    <button
                                        onClick={checkAvailability}
                                        disabled={checking}
                                        className="w-full bg-gray-900 text-white font-bold py-4 rounded-2xl hover:bg-black transition-all shadow-xl active:scale-95 disabled:opacity-50"
                                    >
                                        {checking ? "Checking..." : "Check Availability"}
                                    </button>
                                </div>

                                <div className="pt-2">
                                    <button
                                        onClick={handleBookNow}
                                        className={`w-full font-bold py-5 rounded-2xl transition-all shadow-xl active:scale-95 flex items-center justify-center text-lg ${
                                            available === true
                                            ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200'
                                            : 'bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50'
                                        }`}
                                    >
                                        {available === true ? "Book Now" : "Check Before Booking"}
                                        <ChevronRight className="ml-2 w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            <div className="mt-10 p-6 bg-blue-50 rounded-2xl space-y-4">
                                <div className="flex items-start">
                                    <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5" />
                                    <span className="text-sm text-blue-800 font-medium leading-tight">Free cancellation up to 24h before pickup</span>
                                </div>
                                <div className="flex items-start">
                                    <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5" />
                                    <span className="text-sm text-blue-800 font-medium leading-tight">Instant booking confirmation</span>
                                </div>
                                <div className="flex items-start">
                                    <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5" />
                                    <span className="text-sm text-blue-800 font-medium leading-tight">24/7 Premium customer support</span>
                                </div>
                            </div>

                            <div className="mt-8 text-center text-gray-400 text-xs font-bold uppercase tracking-widest flex items-center justify-center">
                                <Info className="w-3 h-3 mr-1" /> No credit card required to check
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CarDetail;
