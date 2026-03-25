import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import {
    MapPin,
    Plus,
    Edit,
    Trash2,
    ChevronRight,
    LayoutDashboard,
    Car as CarIcon,
    Calendar,
    Users,
    LogOut,
    CheckCircle,
    XCircle,
    Building2,
    Map as MapIcon
} from 'lucide-react';
import { toast } from 'react-toastify';

const AdminLocations = () => {
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingLoc, setEditingLoc] = useState(null);
    const [formData, setFormData] = useState({ name: '', address: '', city: '', is_active: true });

    useEffect(() => {
        const fetchLocations = async () => {
            try {
                const response = await api.get('/locations/all');
                setLocations(response.data.data);
            } catch (error) {
                toast.error("Failed to load locations");
            } finally {
                setLoading(false);
            }
        };
        fetchLocations();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this location?")) return;
        try {
            await api.delete(`/locations/${id}`);
            setLocations(locations.filter(l => l.id !== id));
            toast.success("Location deleted");
        } catch (error) {
            toast.error("Failed to delete location");
        }
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingLoc) {
                const res = await api.put(`/locations/${editingLoc.id}`, formData);
                setLocations(locations.map(l => l.id === editingLoc.id ? res.data.data : l));
                toast.success("Location updated");
            } else {
                const res = await api.post('/locations', formData);
                setLocations([...locations, res.data.data]);
                toast.success("New location added");
            }
            setShowModal(false);
            setEditingLoc(null);
            setFormData({ name: '', address: '', city: '', is_active: true });
        } catch (error) {
            toast.error("Failed to save location");
        }
    };

    const handleEdit = (loc) => {
        setEditingLoc(loc);
        setFormData({ name: loc.name, address: loc.address, city: loc.city, is_active: !!loc.is_active });
        setShowModal(true);
    };

    if (loading) return <div className="min-h-screen bg-gray-50 flex items-center justify-center font-bold text-blue-600 animate-pulse italic">Loading Geographic Data...</div>;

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
                    <Link to="/admin/users" className="flex items-center space-x-4 text-gray-400 hover:text-white hover:bg-white/10 px-6 py-4 rounded-2xl font-bold transition-all">
                        <Users className="w-5 h-5" />
                        <span>Customers</span>
                    </Link>
                    <Link to="/admin/locations" className="flex items-center space-x-4 bg-blue-600 text-white px-6 py-4 rounded-2xl font-bold shadow-lg shadow-blue-900/40">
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

            {/* Main Area */}
            <div className="flex-grow lg:ml-72 pb-12 px-8 pt-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight italic">Service Points</h1>
                        <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mt-1">Manage pickup and return stations</p>
                    </div>
                    <button
                        onClick={() => { setEditingLoc(null); setShowModal(true); }}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-blue-100 flex items-center transition-all active:scale-95 group"
                    >
                        <Plus className="w-5 h-5 mr-3 transform group-hover:rotate-90 transition-transform" />
                        Add Station
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {locations.map((loc) => (
                        <div key={loc.id} className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col group hover:shadow-2xl hover:scale-105 transition-all duration-500">
                            <div className="flex justify-between items-start mb-6">
                                <div className="h-16 w-16 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                                    <Building2 className="w-8 h-8" />
                                </div>
                                <div className="flex space-x-2">
                                    <button onClick={() => handleEdit(loc)} className="p-3 bg-gray-50 text-gray-400 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-colors shadow-sm">
                                        <Edit className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => handleDelete(loc.id)} className="p-3 bg-gray-50 text-gray-400 rounded-xl hover:bg-red-50 hover:text-red-600 transition-colors shadow-sm">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            <h3 className="text-xl font-black text-gray-900 leading-tight mb-2 italic tracking-tight">{loc.name}</h3>
                            <p className="text-sm font-bold text-gray-400 flex items-center mb-6">
                                <MapIcon className="w-3.5 h-3.5 mr-2 text-blue-500" /> {loc.address}, {loc.city}
                            </p>

                            <div className="mt-auto pt-6 border-t border-gray-50 flex justify-between items-center">
                                {loc.is_active ? (
                                    <span className="flex items-center text-[10px] font-black uppercase tracking-widest text-green-500 bg-green-50 px-3 py-1 rounded-full">
                                        <CheckCircle className="w-3 h-3 mr-1.5" /> Operational
                                    </span>
                                ) : (
                                    <span className="flex items-center text-[10px] font-black uppercase tracking-widest text-red-400 bg-red-50 px-3 py-1 rounded-full">
                                        <XCircle className="w-3 h-3 mr-1.5" /> Maintenance
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {showModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/80 backdrop-blur-md overflow-y-auto">
                        <div className="bg-white rounded-[2.5rem] p-10 max-w-xl w-full shadow-2xl animate-in zoom-in-95 duration-200">
                            <h2 className="text-3xl font-black text-gray-900 italic tracking-tight mb-10">
                                {editingLoc ? 'Update Station' : 'New Service Point'}
                            </h2>

                            <form onSubmit={handleFormSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Station Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all font-bold"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="md:col-span-2">
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Full Address</label>
                                        <input
                                            type="text"
                                            className="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all font-bold"
                                            value={formData.address}
                                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">City</label>
                                        <input
                                            type="text"
                                            className="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all font-bold"
                                            value={formData.city}
                                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="flex items-end pb-2">
                                        <label className="flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                className="w-6 h-6 text-blue-600 border-gray-300 rounded-xl focus:ring-blue-500"
                                                checked={formData.is_active}
                                                onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                                            />
                                            <span className="ml-3 text-sm font-black text-gray-400 uppercase tracking-widest">Active Station</span>
                                        </label>
                                    </div>
                                </div>

                                <div className="pt-8 flex justify-end gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setShowModal(false)}
                                        className="px-10 py-4 bg-gray-100 text-gray-500 font-black rounded-2xl hover:bg-gray-200 transition-all uppercase tracking-widest text-xs"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-12 py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 uppercase tracking-widest text-xs active:scale-95"
                                    >
                                        Save Station
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminLocations;
