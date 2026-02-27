import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import {
    FiShoppingCart, FiUser, FiLogOut,
    FiPhone, FiSearch, FiChevronDown, FiMapPin,
    FiMenu, FiPackage, FiSun, FiMoon
} from 'react-icons/fi';
import { MdRestaurant } from 'react-icons/md';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
    const { user, logout } = useAuth();
    const { cartCount } = useCart();
    const { isDarkMode, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const [location, setLocation] = React.useState('Unnamed Road, P...');
    const [subLocation, setSubLocation] = React.useState('LPU Jalandhar, Jalandhar');
    const [isLocating, setIsLocating] = React.useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleGetLocation = () => {
        if (!navigator.geolocation) {
            toast.error('Geolocation is not supported by your browser');
            return;
        }

        setIsLocating(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                // Simulate reverse geocoding
                const { latitude, longitude } = position.coords;
                console.log(`User at: ${latitude}, ${longitude}`);

                // In a real app, we'd use a Google Maps API here
                setTimeout(() => {
                    setLocation('Near Model Town');
                    setSubLocation('Jalandhar, Punjab');
                    setIsLocating(false);
                }, 1000);
            },
            () => {
                setIsLocating(false);
                // toast.error('Unable to retrieve your location');
            }
        );
    };

    return (
        <nav className="bg-surface text-text py-3 px-4 md:px-8 border-b border-border sticky top-0 z-50 transition-colors duration-300">
            <div className="max-w-[1400px] mx-auto flex items-center justify-between">
                {/* Left: Logo & Location */}
                <div className="flex items-center gap-6">
                    <Link to="/" className="flex flex-col items-center no-underline leading-none">
                        <span className="text-primary font-black text-2xl italic tracking-tighter">Zomato</span>
                        <span className="text-[10px] font-bold tracking-widest uppercase opacity-80 -mt-1">Pro</span>
                    </Link>

                    <div
                        onClick={handleGetLocation}
                        className={`hidden md:flex items-center gap-2 cursor-pointer group transition-all duration-300 ${isLocating ? 'animate-pulse opacity-50' : ''}`}
                    >
                        <FiMapPin className="text-primary text-lg" />
                        <div className="flex flex-col">
                            <div className="flex items-center gap-1 text-sm font-bold">
                                <span>{isLocating ? 'Detecting...' : location}</span>
                                <FiChevronDown className="text-primary text-xs" />
                            </div>
                            <span className="text-[10px] text-text-muted">{isLocating ? 'Finding your coordinates' : subLocation}</span>
                        </div>
                    </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-6 text-sm font-semibold">
                    <div className="hidden lg:flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                            <FiPhone className="text-primary" />
                        </div>
                        <div className="flex flex-col leading-tight">
                            <span className="text-[10px] text-text-light font-normal text-start">Call us at</span>
                            <span className="text-xs">07304047007</span>
                        </div>
                    </div>

                    <div className="flex flex-col items-center gap-1 cursor-pointer hover:text-primary transition-colors group">
                        <FiSearch className="text-xl group-hover:scale-110 transition-transform" />
                        <span className="text-[10px] uppercase tracking-wide font-bold">Search</span>
                    </div>

                    <Link to="/cart" className="flex flex-col items-center gap-1 no-underline text-text hover:text-primary transition-colors relative group">
                        <FiShoppingCart className="text-xl group-hover:scale-110 transition-transform" />
                        <span className="text-[10px] uppercase tracking-wide font-bold">Cart</span>
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-primary text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    <Link to="/orders" className="flex flex-col items-center gap-1 no-underline text-text hover:text-primary transition-colors group">
                        <FiPackage className="text-xl group-hover:scale-110 transition-transform" />
                        <span className="text-[10px] uppercase tracking-wide font-bold">Orders</span>
                    </Link>

                    {/* Theme Toggle Button */}
                    <div
                        onClick={toggleTheme}
                        className="flex flex-col items-center gap-1 cursor-pointer hover:text-primary transition-colors group px-2"
                        title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                    >
                        {isDarkMode ? (
                            <FiSun className="text-xl group-hover:rotate-45 transition-transform" />
                        ) : (
                            <FiMoon className="text-xl group-hover:-rotate-12 transition-transform" />
                        )}
                        <span className="text-[10px] uppercase tracking-wide font-bold">
                            {isDarkMode ? 'Light' : 'Dark'}
                        </span>
                    </div>

                    {user ? (
                        <div className="flex items-center gap-6 border-l border-border pl-6 ml-2">
                            <Link to="/orders" className="flex flex-col items-center gap-1 no-underline text-text hover:text-primary transition-colors group">
                                <div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center overflow-hidden border border-border">
                                    <FiUser className="text-xl" />
                                </div>
                                <span className="text-[10px] uppercase tracking-wide font-bold">{user.name.split(' ')[0]}</span>
                            </Link>

                            <div className="flex flex-col items-center gap-1 cursor-pointer hover:text-primary transition-colors group" onClick={handleLogout}>
                                <FiLogOut className="text-xl group-hover:scale-110 transition-transform" />
                                <span className="text-[10px] uppercase tracking-wide font-bold">Logout</span>
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center gap-6 border-l border-border pl-6 ml-2">
                            <Link to="/login" className="flex flex-col items-center gap-1 no-underline text-text hover:text-primary transition-colors group">
                                <div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center border border-border">
                                    <FiUser className="text-lg" />
                                </div>
                                <span className="text-[10px] uppercase tracking-wide font-bold">Sign In</span>
                            </Link>

                            <div className="hidden sm:flex flex-col items-center gap-1 cursor-pointer hover:text-primary transition-colors group">
                                <FiMenu className="text-xl group-hover:scale-110 transition-transform" />
                                <span className="text-[10px] uppercase tracking-wide font-bold">My Profile</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
