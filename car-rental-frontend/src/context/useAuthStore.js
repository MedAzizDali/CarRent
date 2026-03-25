import { create } from 'zustand';
import api from '../api/axios';

const useAuthStore = create((set) => ({
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('token') || null,
    isAuthenticated: !!localStorage.getItem('token'),
    isAdmin: JSON.parse(localStorage.getItem('user'))?.role === 'admin',

    login: async (email, password) => {
        try {
            const response = await api.post('/login', { email, password });
            const { user, access_token } = response.data.data;

            localStorage.setItem('token', access_token);
            localStorage.setItem('user', JSON.stringify(user));

            set({
                user,
                token: access_token,
                isAuthenticated: true,
                isAdmin: user.role === 'admin'
            });
            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Login failed'
            };
        }
    },

    register: async (userData) => {
        try {
            const response = await api.post('/register', userData);
            const { user, access_token } = response.data.data;

            localStorage.setItem('token', access_token);
            localStorage.setItem('user', JSON.stringify(user));

            set({
                user,
                token: access_token,
                isAuthenticated: true,
                isAdmin: user.role === 'admin'
            });
            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Registration failed'
            };
        }
    },

    logout: async () => {
        try {
            await api.post('/logout');
        } catch (error) {
            console.error('Logout error', error);
        } finally {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            set({ user: null, token: null, isAuthenticated: false, isAdmin: false });
        }
    },

    updateProfile: (updatedUser) => {
        localStorage.setItem('user', JSON.stringify(updatedUser));
        set({ user: updatedUser, isAdmin: updatedUser.role === 'admin' });
    }
}));

export default useAuthStore;
