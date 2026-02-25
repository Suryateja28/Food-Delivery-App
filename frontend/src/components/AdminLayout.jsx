import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MdRestaurant, MdDashboard, MdFastfood, MdListAlt, MdLogout } from 'react-icons/md';

export default function AdminLayout({ children }) {
    const { logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const links = [
        { to: '/admin/dashboard', label: 'Dashboard', icon: <MdDashboard /> },
        { to: '/admin/restaurants', label: 'Restaurants', icon: <MdFastfood /> },
        { to: '/admin/orders', label: 'Orders', icon: <MdListAlt /> },
    ];

    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };

    return (
        <div className="flex min-h-screen bg-surface-dark">
            {/* Sidebar */}
            <aside className="w-64 bg-secondary text-white flex flex-col shadow-xl">
                <div className="p-6 border-b border-white/10">
                    <Link to="/admin/dashboard" className="flex items-center gap-2 no-underline">
                        <MdRestaurant className="text-primary text-2xl" />
                        <span className="text-xl font-extrabold text-white">ZomatoPro</span>
                    </Link>
                    <p className="text-xs text-white/50 mt-1">Admin Panel</p>
                </div>
                <nav className="flex-1 p-4 flex flex-col gap-1">
                    {links.map(link => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all no-underline
                ${location.pathname.startsWith(link.to)
                                    ? 'bg-primary text-white shadow-md'
                                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                                }`}
                        >
                            <span className="text-lg">{link.icon}</span>
                            {link.label}
                        </Link>
                    ))}
                </nav>
                <div className="p-4 border-t border-white/10">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-all cursor-pointer border-none bg-transparent"
                    >
                        <MdLogout className="text-lg" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
