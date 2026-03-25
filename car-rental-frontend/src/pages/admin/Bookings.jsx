import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import {
    Calendar,
    ChevronRight,
    LayoutDashboard,
    Car as CarIcon,
    Users,
    MapPin,
    LogOut,
    CheckCircle,
    XCircle,
    Search,
    Clock,
    AlertCircle,
    Activity
} from 'lucide-react';
import { toast } from 'react-toastify';

const AdminBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await api.get('/bookings');
                setBookings(response.data.data);
            } catch (error) {
                toast.error("Failed to load bookings");
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    const handleStatusUpdate = async (id, status) => {
        try {
            await api.put(`/bookings/${id}/status`, { status });
            setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));
            toast.success(`Booking ${status} successfully`);
        } catch (error) {
            toast.error("Failed to update status");
        }
    };

    const getStatusStyles = (status) => {
        switch (status) {
            case 'confirmed': return 'bg-green-50 text-green-600 border-green-100';
            case 'pending': return 'bg-yellow-50 text-yellow-600 border-yellow-100';
            case 'active': return 'bg-blue-50 text-blue-600 border-blue-100';
            case 'completed': return 'bg-gray-50 text-gray-600 border-gray-100';
            case 'cancelled': return 'bg-red-50 text-red-600 border-red-100';
            default: return 'bg-gray-50 text-gray-600 border-gray-100';
        }
    };

    if (loading) return <div className="min-h-screen bg-gray-50 flex items-center justify-center font-bold text-blue-600 animate-pulse italic">Loading Reservations...</div>;

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Desktop Sidebar */}
            <div className="hidden lg:flex w-72 bg-gray-900 flex-col border-r border-gray-800 p-8 fixed h-full shadow-2xl">
                <div className="text-2xl font-black text-white mb-16 tracking-tighter italic">CarRental<span className="text-blue-500">Admin</span></div>

                <nav className="space-y-4">
                    <Link to="/admin" className="flex items-center space-x-4 text-gray-400 hover:text-white hover:bg-white/10 px-6 py-4 rounded-2xl font-bold transition-all">
                        <LayoutDashboard className="w-5 h-5" />
                        <span>Overview</span>
                    </Link>
                    <Link to="/admin/cars" className="flex items-center space-x-4 text-gray-400 hover:text-white hover:bg-white/10 px-6 py-4 rounded-2xl font-bold transition-all">
                        <CarIcon className="w-5 h-5" />
                        <span>Fleet</span>
                    </Link>
                    <Link to="/admin/bookings" className="flex items-center space-x-4 bg-blue-600 text-white px-6 py-4 rounded-2xl font-bold shadow-lg shadow-blue-900/40">
                        <Calendar className="w-5 h-5" />
                        <span>Bookings</span>
                    </Link>
                    <Link to="/admin/users" className="flex items-center space-x-4 text-gray-400 hover:text-white hover:bg-white/10 px-6 py-4 rounded-2xl font-bold transition-all">
                        <Users className="w-5 h-5" />
                        <span>Customers</span>
                    </Link>
                    <Link to="/admin/locations" className="flex items-center space-x-4 text-gray-400 hover:text-white hover:bg-white/10 px-6 py-4 rounded-2xl font-bold transition-all">
                        <MapPin className="w-5 h-5" />
                        <span>Locations</span>
                    </Link>
                </nav>

                <div className="mt-auto pt-10 border-t border-gray-800">
                    <button onClick={() => window.location.href = '/'} className="flex items-center space-x-4 text-gray-500 hover:text-white transition-colors px-6 py-4 rounded-2xl font-bold w-full text-left">
                        <LogOut className="w-5 h-5" />
                        <span>Back to Portal</span>
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-grow lg:ml-72 pb-12 px-8 pt-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight italic">Reservations</h1>
                        <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mt-1">Manage customer bookings and statuses</p>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50 border-b border-gray-100">
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Customer & Car</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Schedule</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Revenue</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {bookings.map((booking) => (
                                    <tr key={booking.id} className="hover:bg-blue-50/30 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="flex flex-col">
                                                <p className="font-black text-gray-900 leading-tight mb-1">{booking.user?.name}</p>
                                                <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">{booking.car?.brand} {booking.car?.model}</p>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center text-xs font-bold text-gray-700">
                                                <Clock className="w-3.5 h-3.5 mr-2 text-gray-400" />
                                                {new Date(booking.pickup_date).toLocaleDateString()} - {new Date(booking.return_date).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="font-black text-gray-900 text-lg">${booking.total_price}</span>
                                            <p className="text-[10px] text-gray-400 font-bold">{booking.total_days} days</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusStyles(booking.status)}`}>
                                                {booking.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex justify-end space-x-2">
                                                {booking.status === 'pending' && (
                                                    <>
                                                        <button onClick={() => handleStatusUpdate(booking.id, 'confirmed')} className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors shadow-sm" title="Confirm">
                                                            <CheckCircle className="w-4 h-4" />
                                                        </button>
                                                        <button onClick={() => handleStatusUpdate(booking.id, 'cancelled')} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors shadow-sm" title="Cancel">
                                                            <XCircle className="w-4 h-4" />
                                                        </button>
                                                    </>
                                                )}
                                                {booking.status === 'confirmed' && (
                                                    <button onClick={() => handleStatusUpdate(booking.id, 'active')} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors shadow-sm" title="Mark as Active">
                                                        <Activity className="w-4 h-4" />
                                                    </button>
                                                )}
                                                {booking.status === 'active' && (
                                                    <button onClick={() => handleStatusUpdate(booking.id, 'completed')} className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors shadow-sm" title="Mark as Completed">
                                                        <CheckCircle className="w-4 h-4" />
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {bookings.length === 0 && (
                            <div className="p-20 text-center flex flex-col items-center">
                                <AlertCircle className="w-12 h-12 text-gray-200 mb-4" />
                                <p className="text-gray-400 font-bold italic">No reservations found in the system</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminBookings;
