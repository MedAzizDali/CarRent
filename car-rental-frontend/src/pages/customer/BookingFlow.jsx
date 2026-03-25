import React, { useEffect, useState } from 'react';
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import api from '../../api/axios';
import {
    Calendar,
    MapPin,
    CreditCard,
    ChevronRight,
    ArrowLeft,
    Car,
    CheckCircle,
    Clock,
    Zap,
    Lock
} from 'lucide-react';
import { toast } from 'react-toastify';

const BookingFlow = () => {
    const { carId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const [car, setCar] = useState(null);
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // Booking Form
    const [pickupDate, setPickupDate] = useState(location.state?.pickupDate || new Date().toISOString().split('T')[0]);
    const [returnDate, setReturnDate] = useState(location.state?.returnDate || new Date(Date.now() + 86400000).toISOString().split('T')[0]);
    const [pickupLoc, setPickupLoc] = useState('');
    const [returnLoc, setReturnLoc] = useState('');
    const [notes, setNotes] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [carRes, locRes] = await Promise.all([
                    api.get(`/cars/${carId}`),
                    api.get('/locations')
                ]);
                setCar(carRes.data.data);
                setLocations(locRes.data.data);
                if (locRes.data.data.length > 0) {
                    setPickupLoc(locRes.data.data[0].name);
                    setReturnLoc(locRes.data.data[0].name);
                }
            } catch (error) {
                toast.error("Failed to load booking information");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [carId]);

    const calculateTotalDays = () => {
        const start = new Date(pickupDate);
        const end = new Date(returnDate);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays || 1;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const bookingResponse = await api.post('/bookings', {
                car_id: carId,
                pickup_date: pickupDate,
                return_date: returnDate,
                pickup_location: pickupLoc,
                return_location: returnLoc,
                notes: notes
            });

            const booking = bookingResponse.data.data;
            toast.success("Booking created! Proceeding to payment...");

            // Initiate Mock Payment
            const paymentRes = await api.post('/payments/initiate', {
                booking_id: booking.id
            });

            // Auto-confirm for MVP mock flow
            await api.post('/payments/confirm', {
                booking_id: booking.id,
                transaction_id: paymentRes.data.data.payment_intent.id,
                payment_method: 'mock_card'
            });

            toast.success("Payment successful! Booking confirmed.");
            navigate('/my-bookings');
        } catch (error) {
            toast.error(error.response?.data?.message || "Booking failed");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="min-h-screen bg-gray-50 flex items-center justify-center font-bold">Loading...</div>;

    const totalDays = calculateTotalDays();
    const totalPrice = totalDays * car.price_per_day;

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col pb-20">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-grow">
                <Link to={`/cars/${carId}`} className="inline-flex items-center text-gray-500 hover:text-blue-600 mb-8 font-medium">
                    <ArrowLeft className="mr-2 w-4 h-4" /> Cancel Booking
                </Link>

                <div className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-12">
                    {/* Left: Booking Form */}
                    <div className="lg:col-span-7">
                        <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100 mb-8">
                            <h1 className="text-3xl font-extrabold text-gray-900 mb-10 flex items-center">
                                <span className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center mr-4 text-sm font-bold shadow-lg shadow-blue-100">1</span>
                                Booking Information
                            </h1>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-3 ml-1 uppercase tracking-wider flex items-center">
                                            <Calendar className="w-4 h-4 mr-2 text-blue-600" /> Pickup Date
                                        </label>
                                        <input
                                            type="date"
                                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm transition-all"
                                            value={pickupDate}
                                            onChange={(e) => setPickupDate(e.target.value)}
                                            min={new Date().toISOString().split('T')[0]}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-3 ml-1 uppercase tracking-wider flex items-center">
                                            <Calendar className="w-4 h-4 mr-2 text-blue-600" /> Return Date
                                        </label>
                                        <input
                                            type="date"
                                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm transition-all"
                                            value={returnDate}
                                            onChange={(e) => setReturnDate(e.target.value)}
                                            min={pickupDate}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-3 ml-1 uppercase tracking-wider flex items-center">
                                            <MapPin className="w-4 h-4 mr-2 text-blue-600" /> Pickup Location
                                        </label>
                                        <select
                                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm transition-all"
                                            value={pickupLoc}
                                            onChange={(e) => setPickupLoc(e.target.value)}
                                            required
                                        >
                                            {locations.map(loc => <option key={loc.id} value={loc.name}>{loc.name}, {loc.city}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-3 ml-1 uppercase tracking-wider flex items-center">
                                            <MapPin className="w-4 h-4 mr-2 text-blue-600" /> Return Location
                                        </label>
                                        <select
                                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm transition-all"
                                            value={returnLoc}
                                            onChange={(e) => setReturnLoc(e.target.value)}
                                            required
                                        >
                                            {locations.map(loc => <option key={loc.id} value={loc.name}>{loc.name}, {loc.city}</option>)}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-3 ml-1 uppercase tracking-wider">Additional Notes</label>
                                    <textarea
                                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm min-h-[120px]"
                                        placeholder="Any special requirements?"
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                    ></textarea>
                                </div>

                                <div className="pt-10 border-t border-gray-100">
                                    <h1 className="text-3xl font-extrabold text-gray-900 mb-10 flex items-center">
                                        <span className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center mr-4 text-sm font-bold shadow-lg shadow-blue-100">2</span>
                                        Payment Method
                                    </h1>
                                    <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 flex items-center justify-between group cursor-pointer hover:bg-blue-100 transition-colors">
                                        <div className="flex items-center">
                                            <div className="bg-white p-3 rounded-xl mr-5 shadow-sm">
                                                <CreditCard className="w-6 h-6 text-blue-600" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">Secure Payment</p>
                                                <p className="text-sm text-blue-600 font-medium">Card, Apple Pay, or Google Pay</p>
                                            </div>
                                        </div>
                                        <CheckCircle className="w-6 h-6 text-blue-600 fill-blue-50" />
                                    </div>
                                    <p className="mt-4 text-center text-gray-400 text-xs flex items-center justify-center">
                                        <Lock className="w-3 h-3 mr-1" /> All payments are encrypted and secure
                                    </p>
                                </div>

                                <div className="pt-8">
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="w-full bg-blue-600 text-white font-extrabold py-5 rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center justify-center text-lg disabled:opacity-50 active:scale-95"
                                    >
                                        {submitting ? "Processing..." : `Pay $${totalPrice.toFixed(2)} & Book Now`}
                                        <ChevronRight className="ml-2 w-6 h-6" />
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Right: Booking Summary */}
                    <div className="lg:col-span-5">
                        <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 sticky top-8">
                            <div className="p-8 bg-gray-900 text-white">
                                <h3 className="text-xl font-bold mb-6">Booking Summary</h3>
                                <div className="flex items-center mb-8 bg-white/10 p-4 rounded-2xl">
                                    <div className="h-20 w-32 rounded-xl overflow-hidden mr-4 border border-white/20">
                                        <img
                                            src={car.main_image ? `http://localhost:8000/storage/${car.main_image}` : 'https://via.placeholder.com/200x150?text=Car'}
                                            className="w-full h-full object-cover"
                                            alt={car.brand}
                                        />
                                    </div>
                                    <div>
                                        <p className="font-extrabold text-lg leading-tight">{car.brand} {car.model}</p>
                                        <p className="text-gray-400 text-xs uppercase tracking-widest font-bold">{car.category}</p>
                                    </div>
                                </div>

                                <div className="space-y-4 pt-4 border-t border-white/10">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center text-gray-400 text-sm">
                                            <Calendar className="w-4 h-4 mr-2" /> Dates
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-bold">{new Date(pickupDate).toLocaleDateString()} - {new Date(returnDate).toLocaleDateString()}</p>
                                            <p className="text-xs text-blue-400">{totalDays} days</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center text-gray-400 text-sm">
                                            <MapPin className="w-4 h-4 mr-2" /> Locations
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs text-gray-400">From</p>
                                            <p className="text-sm font-bold mb-1">{pickupLoc || 'Select location'}</p>
                                            <p className="text-xs text-gray-400">To</p>
                                            <p className="text-sm font-bold">{returnLoc || 'Select location'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 bg-white space-y-4">
                                <div className="flex justify-between items-center text-gray-600">
                                    <span>Rate</span>
                                    <span className="font-bold">${car.price_per_day} x {totalDays} days</span>
                                </div>
                                <div className="flex justify-between items-center text-gray-600">
                                    <span>Taxes & Fees</span>
                                    <span className="font-bold">Included</span>
                                </div>
                                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                                    <span className="text-gray-900 font-bold text-xl uppercase tracking-widest">Total</span>
                                    <span className="text-3xl font-extrabold text-blue-600">${totalPrice.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="p-8 bg-blue-50 border-t border-gray-100">
                                <div className="flex items-center text-blue-800 text-sm font-bold mb-4">
                                    <ShieldCheck className="w-5 h-5 mr-3 text-blue-600" /> Guaranteed Security
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex items-center text-xs text-gray-500 font-medium">
                                        <Clock className="w-3.5 h-3.5 mr-2" /> 24/7 Support
                                    </div>
                                    <div className="flex items-center text-xs text-gray-500 font-medium">
                                        <Zap className="w-3.5 h-3.5 mr-2" /> Instant Confirmation
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingFlow;
