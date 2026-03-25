import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import api from '../../api/axios';
import {
    Calendar,
    MapPin,
    Car,
    CreditCard,
    ChevronRight,
    Star,
    Clock,
    CheckCircle,
    XCircle,
    MessageSquare,
    Activity
} from 'lucide-react';
import { toast } from 'react-toastify';

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [reviewing, setReviewing] = useState(null);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [submittingReview, setSubmittingReview] = useState(false);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await api.get('/bookings');
                setBookings(response.data.data);
            } catch (error) {
                toast.error("Failed to load your bookings");
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    const handleCancel = async (id) => {
        if (!window.confirm("Are you sure you want to cancel this booking?")) return;
        try {
            await api.put(`/bookings/${id}/status`, { status: 'cancelled' });
            setBookings(bookings.map(b => b.id === id ? { ...b, status: 'cancelled' } : b));
            toast.success("Booking cancelled successfully");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to cancel booking");
        }
    };

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        setSubmittingReview(true);
        try {
            await api.post('/reviews', {
                car_id: reviewing.car_id,
                booking_id: reviewing.id,
                rating,
                comment
            });
            toast.success("Review submitted! Thank you.");
            setReviewing(null);
            setRating(5);
            setComment('');
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to submit review");
        } finally {
            setSubmittingReview(false);
        }
    };

    const getStatusStyles = (status) => {
        switch (status) {
            case 'confirmed': return 'bg-green-100 text-green-700';
            case 'pending': return 'bg-yellow-100 text-yellow-700';
            case 'active': return 'bg-blue-100 text-blue-700';
            case 'completed': return 'bg-gray-100 text-gray-700';
            case 'cancelled': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    if (loading) return <div className="min-h-screen bg-gray-50 flex items-center justify-center font-bold">Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col pb-20">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-grow">
                <div className="mb-12">
                    <h1 className="text-3xl font-extrabold text-gray-900 mb-2">My Bookings</h1>
                    <p className="text-gray-500 font-medium tracking-wide uppercase text-xs">Manage your past and upcoming rentals</p>
                </div>

                {bookings.length > 0 ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {bookings.map((booking) => (
                            <div key={booking.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col md:flex-row h-full group hover:shadow-xl transition-all duration-300">
                                {/* Left: Car Image & Price */}
                                <div className="md:w-1/3 relative overflow-hidden bg-gray-100 h-48 md:h-auto">
                                    <img
                                        src={booking.car?.main_image ? `http://localhost:8000/storage/${booking.car.main_image}` : 'https://via.placeholder.com/300x400?text=Car'}
                                        alt={booking.car?.brand}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                    <div className="absolute bottom-4 left-4 text-white">
                                        <p className="text-xl font-extrabold">${booking.total_price}</p>
                                        <p className="text-xs text-white/70 font-bold uppercase tracking-widest">{booking.total_days} Days</p>
                                    </div>
                                </div>

                                {/* Right: Booking Details */}
                                <div className="md:w-2/3 p-8 flex flex-col h-full relative">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                                                {booking.car?.brand} {booking.car?.model}
                                            </h3>
                                            <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${getStatusStyles(booking.status)}`}>
                                                {booking.status}
                                            </span>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">ID</p>
                                            <p className="text-sm font-bold text-gray-900">#{booking.id}</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mb-8">
                                        <div className="space-y-4">
                                            <div>
                                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Pickup</p>
                                                <div className="flex items-start text-xs font-bold text-gray-700">
                                                    <Calendar className="w-3.5 h-3.5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" />
                                                    {new Date(booking.pickup_date).toLocaleDateString()}
                                                </div>
                                            </div>
                                            <div className="flex items-start text-xs font-bold text-gray-700">
                                                <MapPin className="w-3.5 h-3.5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" />
                                                {booking.pickup_location}
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <div>
                                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Return</p>
                                                <div className="flex items-start text-xs font-bold text-gray-700">
                                                    <Calendar className="w-3.5 h-3.5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" />
                                                    {new Date(booking.return_date).toLocaleDateString()}
                                                </div>
                                            </div>
                                            <div className="flex items-start text-xs font-bold text-gray-700">
                                                <MapPin className="w-3.5 h-3.5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" />
                                                {booking.return_location}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-auto pt-6 border-t border-gray-100 flex flex-wrap gap-4 items-center justify-between">
                                        <div className="flex items-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                                            <Clock className="w-3 h-3 mr-1" /> Booked {new Date(booking.created_at).toLocaleDateString()}
                                        </div>

                                        <div className="flex space-x-3">
                                            {booking.status === 'pending' && (
                                                <button
                                                    onClick={() => handleCancel(booking.id)}
                                                    className="inline-flex items-center px-4 py-2 bg-red-50 text-red-600 text-xs font-bold rounded-xl hover:bg-red-100 transition-colors"
                                                >
                                                    <XCircle className="w-3.5 h-3.5 mr-2" /> Cancel
                                                </button>
                                            )}
                                            {booking.status === 'completed' && (
                                                <button
                                                    onClick={() => setReviewing(booking)}
                                                    className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-600 text-xs font-bold rounded-xl hover:bg-blue-100 transition-colors"
                                                >
                                                    <MessageSquare className="w-3.5 h-3.5 mr-2" /> Leave Review
                                                </button>
                                            )}
                                            <Link
                                                to={`/cars/${booking.car_id}`}
                                                className="inline-flex items-center px-4 py-2 bg-gray-50 text-gray-600 text-xs font-bold rounded-xl hover:bg-gray-100 transition-colors"
                                            >
                                                View Car
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 px-4 bg-white rounded-3xl border border-gray-100 shadow-sm">
                        <div className="bg-blue-50 p-6 rounded-full mb-6">
                            <Car className="w-12 h-12 text-blue-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">No bookings yet</h2>
                        <p className="text-gray-500 text-center max-w-sm mb-8">Ready to start your first trip? Explore our fleet of vehicles and find the perfect ride for you.</p>
                        <Link
                            to="/cars"
                            className="bg-blue-600 text-white font-extrabold px-10 py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-100"
                        >
                            Browse Vehicles
                        </Link>
                    </div>
                )}
            </div>

            {/* Review Modal */}
            {reviewing && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white rounded-3xl p-10 max-w-lg w-full shadow-2xl animate-in zoom-in-95 duration-200">
                        <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Share your experience</h2>
                        <p className="text-gray-500 text-sm mb-8">Reviewing your trip for {reviewing.car?.brand} {reviewing.car?.model}</p>

                        <form onSubmit={handleReviewSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-3 ml-1 uppercase tracking-wider">Rating</label>
                                <div className="flex space-x-4 justify-center bg-gray-50 p-6 rounded-2xl border border-gray-100">
                                    {[1, 2, 3, 4, 5].map((val) => (
                                        <button
                                            key={val}
                                            type="button"
                                            onClick={() => setRating(val)}
                                            className="focus:outline-none transform hover:scale-125 transition-transform"
                                        >
                                            <Star className={`w-8 h-8 ${rating >= val ? 'text-yellow-400 fill-current' : 'text-gray-200'}`} />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-3 ml-1 uppercase tracking-wider">Your Comment</label>
                                <textarea
                                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm min-h-[120px]"
                                    placeholder="Tell us what you liked or how we can improve..."
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                    required
                                ></textarea>
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setReviewing(null)}
                                    className="flex-1 bg-gray-100 text-gray-600 font-bold py-4 rounded-2xl hover:bg-gray-200 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={submittingReview}
                                    className="flex-1 bg-blue-600 text-white font-extrabold py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 disabled:opacity-50"
                                >
                                    {submittingReview ? "Sending..." : "Submit Review"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyBookings;
