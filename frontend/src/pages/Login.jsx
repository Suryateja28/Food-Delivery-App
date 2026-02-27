import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MdRestaurant } from 'react-icons/md';
import toast from 'react-hot-toast';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await login(email, password);
            toast.success('Welcome back!');
            navigate('/');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-surface to-primary/5 px-4 transition-colors duration-300">
            <div className="bg-card rounded-2xl shadow-xl w-full max-w-md p-8 border border-border">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4">
                        <MdRestaurant className="text-primary text-3xl" />
                    </div>
                    <h1 className="text-2xl font-bold text-text">Welcome Back</h1>
                    <p className="text-text-muted text-sm mt-1">Sign in to order delicious food</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-text mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-2.5 border border-border bg-surface-soft rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm text-text"
                            placeholder="Enter your email address"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-2.5 border border-border bg-surface-soft rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm text-text"
                            placeholder="Enter your password"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-all disabled:opacity-50 cursor-pointer text-sm border-none"
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p className="text-center text-sm text-text-muted mt-6">
                    {'Don\'t have an account? '}
                    <Link to="/register" className="text-primary font-semibold hover:underline no-underline">Register</Link>
                </p>
                <p className="text-center text-xs text-text-muted mt-3">
                    <Link to="/admin/login" className="text-text-light hover:text-primary no-underline">Admin Login →</Link>
                </p>
            </div>
        </div>
    );
}
