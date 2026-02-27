import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { MdRestaurant } from 'react-icons/md';
import toast from 'react-hot-toast';

export default function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const data = await login(email, password);
            if (data.user.role !== 'admin') {
                toast.error('Access denied. Admin only.');
                return;
            }
            toast.success('Welcome, Admin!');
            navigate('/admin/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-surface px-4 transition-colors duration-300">
            <div className="bg-card rounded-2xl shadow-2xl w-full max-w-md p-8 border border-border">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-surface-soft rounded-2xl mb-4">
                        <MdRestaurant className="text-primary text-3xl" />
                    </div>
                    <h1 className="text-2xl font-bold text-text">Admin Login</h1>
                    <p className="text-text-muted text-sm mt-1">ZomatoPro Admin Panel</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-text mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-2.5 bg-surface border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm"
                            placeholder="admin@zomatopro.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-2.5 bg-surface border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm"
                            placeholder="••••••••"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-all disabled:opacity-50 cursor-pointer text-sm border-none shadow-lg shadow-primary/20"
                    >
                        {loading ? 'Signing in...' : 'Admin Sign In'}
                    </button>
                </form>
            </div>
        </div>

    );
}
