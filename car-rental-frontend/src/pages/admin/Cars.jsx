import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import api from '../../api/axios';
import {
    Plus,
    Search,
    Edit,
    Trash2,
    Filter,
    ChevronLeft,
    ChevronRight,
    LayoutDashboard,
    Car as CarIcon,
    Calendar,
    Users,
    MapPin,
    LogOut,
    CheckCircle,
    XCircle,
    Package,
    Settings,
    Star,
    Camera
} from 'lucide-react';
import { toast } from 'react-toastify';

const AdminCars = () => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingCar, setEditingCar] = useState(null);
    const [categories, setCategories] = useState([]);

    // Form states
    const [formData, setFormData] = useState({
        brand: '', model: '', year: new Date().getFullYear(),
        color: '', plate_number: '', category: 'economy',
        seats: 5, transmission: 'auto', fuel_type: 'Petrol',
        price_per_day: '', description: '', is_available: true
    });
    const [mainImage, setMainImage] = useState(null);

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const response = await api.get('/cars');
                setCars(response.data.data.data);
                const catRes = await api.get('/categories');
                setCategories(catRes.data.data);
            } catch (error) {
                toast.error("Failed to load cars");
            } finally {
                setLoading(false);
            }
        };
        fetchCars();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this vehicle from fleet?")) return;
        try {
            await api.delete(`/cars/${id}`);
            setCars(cars.filter(c => c.id !== id));
            toast.success("Vehicle deleted successfully");
        } catch (error) {
            toast.error("Failed to delete vehicle");
        }
    };

    const handleEdit = (car) => {
        setEditingCar(car);
        setFormData({
            brand: car.brand, model: car.model, year: car.year,
            color: car.color, plate_number: car.plate_number, category: car.category,
            seats: car.seats, transmission: car.transmission, fuel_type: car.fuel_type,
            price_per_day: car.price_per_day, description: car.description || '',
            is_available: !!car.is_available
        });
        setShowModal(true);
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        Object.keys(formData).forEach(key => data.append(key, formData[key]));
        if (mainImage) data.append('main_image', mainImage);

        try {
            if (editingCar) {
                data.append('_method', 'PUT');
                const res = await api.post(`/cars/${editingCar.id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                setCars(cars.map(c => c.id === editingCar.id ? res.data.data : c));
                toast.success("Vehicle updated");
            } else {
                const res = await api.post('/cars', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                setCars([res.data.data, ...cars]);
                toast.success("New vehicle added to fleet");
            }
            setShowModal(false);
            setEditingCar(null);
            setFormData({ brand: '', model: '', year: 2024, color: '', plate_number: '', category: 'economy', seats: 5, transmission: 'auto', fuel_type: 'Petrol', price_per_day: '', description: '', is_available: true });
            setMainImage(null);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to save vehicle");
        }
    };

    if (loading) return <div className="min-h-screen bg-gray-50 flex items-center justify-center font-bold text-blue-600 animate-pulse italic">Loading Fleet Management...</div>;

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
                    <Link to="/admin/cars" className="flex items-center space-x-4 bg-blue-600 text-white px-6 py-4 rounded-2xl font-bold shadow-lg shadow-blue-900/40">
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
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight italic">Fleet Management</h1>
                        <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mt-1">Manage your vehicle inventory and status</p>
                    </div>
                    <button
                        onClick={() => { setEditingCar(null); setShowModal(true); }}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-blue-100 flex items-center transition-all active:scale-95 group"
                    >
                        <Plus className="w-5 h-5 mr-3 transform group-hover:rotate-90 transition-transform" />
                        Add Vehicle
                    </button>
                </div>

                {/* Search & Filter Bar */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row gap-4 items-center">
                    <div className="relative flex-grow w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by brand, model, or plate number..."
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-sm font-medium"
                        />
                    </div>
                    <div className="flex items-center space-x-2 w-full md:w-auto">
                        <div className="bg-gray-50 p-4 rounded-2xl flex items-center text-sm font-bold text-gray-500 cursor-pointer hover:bg-gray-100 transition-colors">
                            <Filter className="w-4 h-4 mr-2" /> All Categories
                        </div>
                    </div>
                </div>

                {/* Cars Table/Grid */}
                <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50 border-b border-gray-100">
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Vehicle</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Details</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Price/Day</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {cars.map((car) => (
                                    <tr key={car.id} className="hover:bg-blue-50/30 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center">
                                                <div className="h-16 w-24 rounded-xl overflow-hidden mr-6 shadow-sm border border-white flex-shrink-0 group-hover:scale-110 transition-transform">
                                                    <img
                                                        src={car.main_image ? `http://localhost:8000/storage/${car.main_image}` : 'https://via.placeholder.com/200x150?text=Car'}
                                                        className="w-full h-full object-cover"
                                                        alt={car.brand}
                                                    />
                                                </div>
                                                <div>
                                                    <p className="font-black text-gray-900 leading-tight italic">{car.brand} {car.model}</p>
                                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{car.plate_number}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center space-x-3">
                                                <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter">
                                                    {car.category}
                                                </span>
                                                <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter">
                                                    {car.transmission}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="font-black text-blue-600 text-lg">${car.price_per_day}</span>
                                        </td>
                                        <td className="px-8 py-6">
                                            {car.is_available ? (
                                                <span className="inline-flex items-center bg-green-50 text-green-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-inner shadow-green-100/50">
                                                    <CheckCircle className="w-3 h-3 mr-1.5" /> Available
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center bg-red-50 text-red-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-inner shadow-red-100/50">
                                                    <XCircle className="w-3 h-3 mr-1.5" /> Maintenance
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex justify-end space-x-3">
                                                <button onClick={() => handleEdit(car)} className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors shadow-sm">
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button onClick={() => handleDelete(car.id)} className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors shadow-sm">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Modal (Add/Edit) */}
                {showModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/80 backdrop-blur-md overflow-y-auto">
                        <div className="bg-white rounded-[2.5rem] p-10 max-w-4xl w-full shadow-2xl animate-in zoom-in-95 duration-200 my-8">
                            <div className="flex justify-between items-center mb-10 pb-6 border-b border-gray-100">
                                <div>
                                    <h2 className="text-3xl font-black text-gray-900 italic tracking-tight">
                                        {editingCar ? 'Update Vehicle' : 'New Fleet Entry'}
                                    </h2>
                                    <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mt-1">Vehicle specification form</p>
                                </div>
                                <button onClick={() => setShowModal(false)} className="bg-gray-50 p-4 rounded-2xl hover:bg-gray-100 transition-colors">
                                    <XCircle className="w-6 h-6 text-gray-400" />
                                </button>
                            </div>

                            <form onSubmit={handleFormSubmit} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Brand</label>
                                        <input
                                            type="text"
                                            className="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all font-bold"
                                            value={formData.brand}
                                            onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Model</label>
                                        <input
                                            type="text"
                                            className="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all font-bold"
                                            value={formData.model}
                                            onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Plate Number</label>
                                        <input
                                            type="text"
                                            className="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all font-bold"
                                            value={formData.plate_number}
                                            onChange={(e) => setFormData({ ...formData, plate_number: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Category</label>
                                        <select
                                            className="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all font-bold"
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        >
                                            <option value="economy">Economy</option>
                                            <option value="standard">Standard</option>
                                            <option value="luxury">Luxury</option>
                                            <option value="SUV">SUV</option>
                                            <option value="van">Van</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Price / Day</label>
                                        <input
                                            type="number"
                                            className="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all font-bold"
                                            value={formData.price_per_day}
                                            onChange={(e) => setFormData({ ...formData, price_per_day: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Year</label>
                                        <input
                                            type="number"
                                            className="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all font-bold"
                                            value={formData.year}
                                            onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Seats</label>
                                        <input
                                            type="number"
                                            className="w-full bg-gray-50 border border-transparent rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all font-bold"
                                            value={formData.seats}
                                            onChange={(e) => setFormData({ ...formData, seats: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="relative group">
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Vehicle Image</label>
                                        <div className="relative h-40 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center transition-all group-hover:border-blue-300 group-hover:bg-blue-50/50 overflow-hidden">
                                            {mainImage ? (
                                                <img src={URL.createObjectURL(mainImage)} className="w-full h-full object-contain" alt="Preview" />
                                            ) : (
                                                <>
                                                    <Camera className="w-10 h-10 text-gray-300 mb-2 group-hover:text-blue-400 transition-colors" />
                                                    <p className="text-xs font-bold text-gray-400 group-hover:text-blue-500 transition-colors">Click or drag to upload</p>
                                                </>
                                            )}
                                            <input
                                                type="file"
                                                className="absolute inset-0 opacity-0 cursor-pointer"
                                                onChange={(e) => setMainImage(e.target.files[0])}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Description</label>
                                        <textarea
                                            className="w-full h-40 bg-gray-50 border border-transparent rounded-3xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all font-bold resize-none"
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        ></textarea>
                                    </div>
                                </div>

                                <div className="pt-8 flex justify-end gap-4 border-t border-gray-100">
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
                                        {editingCar ? 'Update Fleet' : 'Add to Fleet'}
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

export default AdminCars;
