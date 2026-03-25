import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../context/useAuthStore';
import { LogOut, User, Car, Calendar, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
    const { isAuthenticated, isAdmin, user, logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <Link to="/" className="flex-shrink-0 flex items-center font-bold text-2xl text-blue-600">
                            CarRental
                        </Link>
                        <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                            <Link to="/" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                                Home
                            </Link>
                            <Link to="/cars" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                                Cars
                            </Link>
                        </div>
                    </div>
                    <div className="hidden sm:ml-6 sm:flex sm:items-center">
                        {isAuthenticated ? (
                            <div className="flex items-center space-x-4">
                                {isAdmin && (
                                    <Link to="/admin" className="text-gray-500 hover:text-gray-700 flex items-center text-sm font-medium">
                                        <LayoutDashboard className="w-4 h-4 mr-1" />
                                        Dashboard
                                    </Link>
                                )}
                                <Link to="/my-bookings" className="text-gray-500 hover:text-gray-700 flex items-center text-sm font-medium">
                                    <Calendar className="w-4 h-4 mr-1" />
                                    My Bookings
                                </Link>
                                <Link to="/profile" className="text-gray-500 hover:text-gray-700 flex items-center text-sm font-medium">
                                    <User className="w-4 h-4 mr-1" />
                                    {user?.name}
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="text-red-500 hover:text-red-700 flex items-center text-sm font-medium"
                                >
                                    <LogOut className="w-4 h-4 mr-1" />
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link to="/login" className="text-gray-500 hover:text-gray-700 text-sm font-medium">
                                    Login
                                </Link>
                                <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">
                                    Register
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
