import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiUser, FiLogOut, FiHome, FiClock } from 'react-icons/fi';
import { MdRestaurant } from 'react-icons/md';

export default function Navbar() {
    const { user, logout } = useAuth();
    const { cartCount } = useCart();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 no-underline">
                        <MdRestaurant className="text-primary text-2xl" />
                        <span className="text-xl font-extrabold text-primary tracking-tight">ZomatoPro</span>
                    </Link>

                    {/* Nav Links */}
                    <div className="flex items-center gap-1">
                        <Link to="/" className="flex items-center gap-1 px-3 py-2 rounded-lg text-text-light hover:text-primary hover:bg-primary/5 transition-all no-underline text-sm font-medium">
                            <FiHome className="text-base" /> Home
                        </Link>

                        {user && user.role !== 'admin' && (
                            <>
                                <Link to="/orders" className="flex items-center gap-1 px-3 py-2 rounded-lg text-text-light hover:text-primary hover:bg-primary/5 transition-all no-underline text-sm font-medium">
                                    <FiClock className="text-base" /> Orders
                                </Link>
                                <Link to="/cart" className="relative flex items-center gap-1 px-3 py-2 rounded-lg text-text-light hover:text-primary hover:bg-primary/5 transition-all no-underline text-sm font-medium">
                                    <FiShoppingCart className="text-base" /> Cart
                                    {cartCount > 0 && (
                                        <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                            {cartCount}
                                        </span>
                                    )}
                                </Link>
                            </>
                        )}

                        {user ? (
                            <div className="flex items-center gap-2 ml-2">
                                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-dark rounded-full">
                                    <FiUser className="text-primary text-sm" />
                                    <span className="text-sm font-medium text-text">{user.name}</span>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-1 px-3 py-1.5 text-text-light hover:text-danger rounded-lg hover:bg-danger/5 transition-all text-sm cursor-pointer border-none bg-transparent font-medium"
                                >
                                    <FiLogOut className="text-sm" /> Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 ml-2">
                                <Link to="/login" className="px-4 py-1.5 text-sm font-semibold text-primary border border-primary rounded-lg hover:bg-primary hover:text-white transition-all no-underline">
                                    Login
                                </Link>
                                <Link to="/register" className="px-4 py-1.5 text-sm font-semibold text-white bg-primary rounded-lg hover:bg-primary-dark transition-all no-underline">
                                    Register
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
