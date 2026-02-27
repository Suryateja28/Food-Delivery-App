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
        { to: '/admin/orders', label: 'Manage Orders', icon: <MdListAlt /> },
    ];

    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };

    return (
        <div className="flex min-h-screen bg-surface text-text transition-colors duration-300">
            {/* Sidebar */}
            <aside className="w-72 bg-card border-r border-border flex flex-col shadow-2xl sticky top-0 h-screen">
                <div className="p-8 border-b border-border">
                    <Link to="/admin/dashboard" className="flex flex-col items-center no-underline leading-none">
                        <span className="text-primary font-black text-3xl italic tracking-tighter">Zomato</span>
                        <span className="text-[10px] font-bold tracking-widest uppercase text-text/60 -mt-1">Pro Admin</span>
                    </Link>
                </div>

                <nav className="flex-1 p-6 flex flex-col gap-2">
                    {links.map(link => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className={`flex items-center gap-4 px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all no-underline
                ${location.pathname.startsWith(link.to)
                                    ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-105'
                                    : 'text-text-muted hover:bg-surface-soft hover:text-text'
                                }`}
                        >
                            <span className="text-xl">{link.icon}</span>
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="p-6 border-t border-border">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-4 w-full px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest text-text-muted hover:bg-red-500/10 hover:text-red-500 transition-all cursor-pointer border-none bg-transparent"
                    >
                        <MdLogout className="text-xl" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-10 overflow-y-auto">
                <div className="max-w-6xl mx-auto">
                    {children}
                </div>
            </main>
        </div>

    );
}
