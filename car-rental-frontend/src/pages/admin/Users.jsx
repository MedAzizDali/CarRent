import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import {
    Users,
    ChevronRight,
    LayoutDashboard,
    Car as CarIcon,
    Calendar,
    MapPin,
    LogOut,
    Search,
    User,
    Mail,
    Phone,
    Trash2,
    Shield
} from 'lucide-react';
import { toast } from 'react-toastify';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await api.get('/users');
                setUsers(response.data.data);
            } catch (error) {
                toast.error("Failed to load users");
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this user?")) return;
        try {
            await api.delete(`/users/${id}`);
            setUsers(users.filter(u => u.id !== id));
            toast.success("User deleted successfully");
        } catch (error) {
            toast.error("Failed to delete user");
        }
    };

    if (loading) return <div className="min-h-screen bg-gray-50 flex items-center justify-center font-bold text-blue-600 animate-pulse italic">Loading Customer Data...</div>;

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
                    <Link to="/admin/bookings" className="flex items-center space-x-4 text-gray-400 hover:text-white hover:bg-white/10 px-6 py-4 rounded-2xl font-bold transition-all">
                        <Calendar className="w-5 h-5" />
                        <span>Bookings</span>
                    </Link>
                    <Link to="/admin/users" className="flex items-center space-x-4 bg-blue-600 text-white px-6 py-4 rounded-2xl font-bold shadow-lg shadow-blue-900/40">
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
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight italic">Customers</h1>
                        <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mt-1">Manage all registered user accounts</p>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50 border-b border-gray-100">
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">User Details</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Contact Info</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Role</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Joined Date</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {users.map((user) => (
                                    <tr key={user.id} className="hover:bg-blue-50/30 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center font-black text-blue-600 mr-4 border border-blue-200">
                                                    {user.name.charAt(0)}
                                                </div>
                                                <div className="flex flex-col">
                                                    <p className="font-black text-gray-900 leading-tight mb-1">{user.name}</p>
                                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">UID: {user.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex flex-col space-y-1">
                                                <div className="flex items-center text-xs font-bold text-gray-700">
                                                    <Mail className="w-3.5 h-3.5 mr-2 text-gray-400" />
                                                    {user.email}
                                                </div>
                                                {user.phone && (
                                                    <div className="flex items-center text-xs font-bold text-gray-700">
                                                        <Phone className="w-3.5 h-3.5 mr-2 text-gray-400" />
                                                        {user.phone}
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            {user.role === 'admin' ? (
                                                <span className="inline-flex items-center bg-purple-50 text-purple-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-purple-100">
                                                    <Shield className="w-3 h-3 mr-1.5" /> Admin
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center bg-blue-50 text-blue-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-100">
                                                    <User className="w-3 h-3 mr-1.5" /> Customer
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="text-xs font-bold text-gray-700">
                                                {new Date(user.created_at).toLocaleDateString()}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <button
                                                onClick={() => handleDelete(user.id)}
                                                disabled={user.role === 'admin'}
                                                className={`p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors shadow-sm ${user.role === 'admin' ? 'opacity-20 cursor-not-allowed' : ''}`}
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminUsers;
