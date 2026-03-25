import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import api from '../../api/axios';
import {
    BarChart3,
    Car,
    Calendar,
    Users,
    TrendingUp,
    DollarSign,
    ChevronRight,
    Star,
    Clock,
    Activity,
    ArrowUpRight,
    MapPin,
    Package,
    ShieldCheck,
    LogOut,
    Settings,
    LayoutDashboard
} from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [popularCars, setPopularCars] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [statsRes, carsRes] = await Promise.all([
                    api.get('/admin/stats/overview'),
                    api.get('/admin/stats/popular-cars')
                ]);
                setStats(statsRes.data.data);
                setPopularCars(carsRes.data.data);
            } catch (error) {
                console.error("Error fetching dashboard data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    const statCards = [
        { title: 'Total Revenue', value: `$${stats?.total_revenue?.toLocaleString() || 0}`, icon: DollarSign, color: 'bg-green-100 text-green-600', trend: '+12.5%' },
        { title: 'Total Bookings', value: stats?.total_bookings || 0, icon: Calendar, color: 'bg-blue-100 text-blue-600', trend: '+8.2%' },
        { title: 'Active Bookings', value: stats?.active_bookings || 0, icon: Activity, color: 'bg-purple-100 text-purple-600', trend: '+4.1%' },
        { title: 'Fleet Size', value: stats?.total_cars || 0, icon: Car, color: 'bg-orange-100 text-orange-600', trend: '+2' },
        { title: 'Total Customers', value: stats?.total_users || 0, icon: Users, color: 'bg-indigo-100 text-indigo-600', trend: '+15.3%' },
    ];

    if (loading) return <div className="min-h-screen bg-gray-50 flex items-center justify-center font-bold italic text-blue-600 animate-pulse">Loading Dashboard...</div>;

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar (simplified for desktop) */}
            <div className="hidden lg:flex w-72 bg-gray-900 flex-col border-r border-gray-800 p-8 fixed h-full shadow-2xl">
                <div className="text-2xl font-black text-white mb-16 tracking-tighter italic">CarRental<span className="text-blue-500">Admin</span></div>

                <nav className="space-y-4">
                    <Link to="/admin" className="flex items-center space-x-4 bg-blue-600 text-white px-6 py-4 rounded-2xl font-bold shadow-lg shadow-blue-900/40">
                        <LayoutDashboard className="w-5 h-5" />
                        <span>Overview</span>
                    </Link>
                    <Link to="/admin/cars" className="flex items-center space-x-4 text-gray-400 hover:text-white hover:bg-white/10 px-6 py-4 rounded-2xl font-bold transition-all">
                        <Car className="w-5 h-5" />
                        <span>Fleet</span>
                    </Link>
                    <Link to="/admin/bookings" className="flex items-center space-x-4 text-gray-400 hover:text-white hover:bg-white/10 px-6 py-4 rounded-2xl font-bold transition-all">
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

            {/* Main Content */}
            <div className="flex-grow lg:ml-72 pb-12 px-8 pt-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">System Overview</h1>
                        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mt-1">Real-time performance analytics</p>
                    </div>
                    <div className="flex space-x-4 bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
                        <div className="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl font-bold text-sm flex items-center shadow-inner">
                            <TrendingUp className="w-4 h-4 mr-2" /> Live
                        </div>
                        <div className="px-4 py-2 text-gray-400 rounded-xl font-bold text-sm flex items-center hover:bg-gray-50 transition-colors cursor-pointer">
                            Monthly
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
                    {statCards.map((card, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative group overflow-hidden transition-all duration-500 hover:shadow-2xl hover:scale-105">
                            <div className="flex justify-between items-start mb-6">
                                <div className={`${card.color} p-4 rounded-2xl shadow-sm`}>
                                    <card.icon className="w-6 h-6" />
                                </div>
                                <span className="text-xs font-black text-green-500 bg-green-50 px-2 py-1 rounded-full flex items-center">
                                    <ArrowUpRight className="w-3 h-3 mr-1" /> {card.trend}
                                </span>
                            </div>
                            <h3 className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-1">{card.title}</h3>
                            <p className="text-3xl font-black text-gray-900 leading-tight">{card.value}</p>

                            <div className={`absolute bottom-0 left-0 h-1 bg-current opacity-20 group-hover:opacity-100 transition-opacity duration-500 w-full`}></div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-12">
                    {/* Popular Cars Section */}
                    <div className="xl:col-span-2 bg-white rounded-3xl p-10 shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-10">
                            <div>
                                <h2 className="text-2xl font-black text-gray-900 tracking-tight">Top Performance Models</h2>
                                <p className="text-gray-400 font-bold text-xs uppercase tracking-widest mt-1">Most booked vehicles of the month</p>
                            </div>
                            <Link to="/admin/cars" className="bg-gray-50 text-gray-900 hover:bg-gray-100 p-4 rounded-2xl transition-all shadow-sm group">
                                <ChevronRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>

                        <div className="space-y-6">
                            {popularCars.map((car, idx) => (
                                <div key={car.id} className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-blue-50/40 hover:border-blue-100 transition-all duration-300 group">
                                    <div className="flex items-center">
                                        <div className="h-20 w-32 rounded-xl overflow-hidden mr-6 shadow-md border border-white">
                                            <img
                                                src={car.main_image ? `http://localhost:8000/storage/${car.main_image}` : 'https://via.placeholder.com/200x150?text=Car'}
                                                alt={car.brand}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                            />
                                        </div>
                                        <div>
                                            <p className="font-black text-lg text-gray-900 leading-tight mb-1">{car.brand} {car.model}</p>
                                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest flex items-center">
                                                <Star className="w-3 h-3 text-yellow-400 fill-current mr-2" /> 4.9 • {car.category}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-black text-gray-900 leading-tight mb-1">{car.bookings_count}</p>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none">Bookings</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Actions / Recent Activity */}
                    <div className="bg-gray-900 rounded-3xl p-10 shadow-2xl relative overflow-hidden flex flex-col">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <Settings className="w-40 h-40 text-white" />
                        </div>

                        <h2 className="text-2xl font-black text-white tracking-tight mb-10 relative z-10">Management Hub</h2>

                        <div className="space-y-4 relative z-10">
                            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white p-6 rounded-2xl flex items-center justify-between transition-all font-bold shadow-xl shadow-blue-900/40 group">
                                <div className="flex items-center">
                                    <div className="bg-white/20 p-2 rounded-xl mr-4"><Package className="w-5 h-5" /></div>
                                    Add New Vehicle
                                </div>
                                <ArrowUpRight className="w-5 h-5 group-hover:scale-125 transition-transform" />
                            </button>
                            <button className="w-full bg-white/10 hover:bg-white/20 text-white p-6 rounded-2xl flex items-center justify-between transition-all font-bold group border border-white/10">
                                <div className="flex items-center">
                                    <div className="bg-white/10 p-2 rounded-xl mr-4"><ShieldCheck className="w-5 h-5" /></div>
                                    Review All Payments
                                </div>
                                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="w-full bg-white/10 hover:bg-white/20 text-white p-6 rounded-2xl flex items-center justify-between transition-all font-bold group border border-white/10">
                                <div className="flex items-center">
                                    <div className="bg-white/10 p-2 rounded-xl mr-4"><Star className="w-5 h-5" /></div>
                                    Manage Reviews
                                </div>
                                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>

                        <div className="mt-auto pt-10 relative z-10">
                            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-3xl border border-gray-800 shadow-inner">
                                <h4 className="text-white font-black mb-2 flex items-center">
                                    <BarChart3 className="w-4 h-4 mr-2 text-blue-500" /> System Health
                                </h4>
                                <div className="flex justify-between text-xs text-gray-500 font-bold uppercase tracking-widest mb-4">
                                    <span>Server Uptime</span>
                                    <span className="text-green-500">99.9%</span>
                                </div>
                                <div className="w-full bg-gray-800 rounded-full h-1.5 overflow-hidden">
                                    <div className="bg-blue-600 h-full w-[95%] shadow-[0_0_10px_rgba(37,99,235,0.5)]"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
