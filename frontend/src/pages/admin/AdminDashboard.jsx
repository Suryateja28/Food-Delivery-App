import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import API from '../../api';
import { MdRestaurant, MdFastfood, MdListAlt, MdAttachMoney } from 'react-icons/md';
import { FiTrendingUp, FiShoppingBag, FiUsers, FiActivity } from 'react-icons/fi';

export default function AdminDashboard() {
    const [stats, setStats] = useState({ restaurants: 0, foods: 0, orders: 0, revenue: 0 });
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const [restRes, ordersRes] = await Promise.all([
                API.get('/restaurants'),
                API.get('/orders/admin')
            ]);
            const restaurants = restRes.data;
            const orders = ordersRes.data;
            const revenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);

            // Count foods across all restaurants
            let totalFoods = 0;
            for (const r of restaurants) {
                try {
                    const foodRes = await API.get(`/foods/${r._id}`);
                    totalFoods += foodRes.data.length;
                } catch (e) { }
            }

            setStats({
                restaurants: restaurants.length,
                foods: totalFoods,
                orders: orders.length,
                revenue
            });
            setRecentOrders(orders.slice(0, 5));
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const statCards = [
        { label: 'Total Revenue', value: `₹${stats.revenue.toLocaleString()}`, icon: <MdAttachMoney />, color: 'from-[#FF3F6C] to-[#EF4444]', trend: '+12%' },
        { label: 'Total Orders', value: stats.orders, icon: <FiShoppingBag />, color: 'from-[#4F46E5] to-[#3B82F6]', trend: '+5%' },
        { label: 'Restaurants', value: stats.restaurants, icon: <MdRestaurant />, color: 'from-[#10B981] to-[#059669]', trend: '+0%' },
        { label: 'Menu Items', value: stats.foods, icon: <MdFastfood />, color: 'from-[#F59E0B] to-[#D97706]', trend: '+8%' },
    ];

    const statusColors = {
        'Pending': 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
        'Preparing': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
        'Out for Delivery': 'bg-purple-500/10 text-purple-600 border-purple-500/20',
        'Delivered': 'bg-green-500/10 text-green-600 border-green-500/20',
        'Cancelled': 'bg-red-500/10 text-red-600 border-red-500/20',
    };

    return (
        <AdminLayout>
            <div className="flex items-center gap-6 mb-10">
                <h1 className="text-4xl font-black italic tracking-tighter text-text whitespace-nowrap uppercase">Dashboard Overview</h1>
                <div className="h-[1px] w-full bg-gradient-to-r from-border to-transparent" />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {statCards.map((card, i) => (
                    <div key={i} className={`bg-gradient-to-br ${card.color} rounded-[32px] p-8 text-white shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-all duration-300`}>
                        <div className="absolute -right-4 -bottom-4 text-white/10 text-9xl group-hover:scale-110 transition-transform duration-500">
                            {card.icon}
                        </div>
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-2xl backdrop-blur-md">
                                    {card.icon}
                                </div>
                                <span className="bg-white/20 px-2 py-1 rounded-full text-[10px] font-black tracking-widest uppercase">{card.trend}</span>
                            </div>
                            <h3 className="text-white/70 text-xs font-black uppercase tracking-widest mb-1">{card.label}</h3>
                            <p className="text-3xl font-black italic tracking-tighter uppercase">{card.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Orders Section */}
            <div className="bg-card rounded-[40px] p-10 shadow-2xl border border-border">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-black italic tracking-tighter text-text uppercase">Recent Orders</h2>
                    <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:text-text transition-colors">See all active orders</button>
                </div>

                {recentOrders.length === 0 ? (
                    <div className="text-center py-20 bg-surface-soft rounded-3xl border border-dashed border-border">
                        <FiActivity className="text-text-muted opacity-10 text-5xl mx-auto mb-4" />
                        <p className="text-text-muted font-bold uppercase tracking-widest">Awaiting new orders...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-border">
                                    <th className="pb-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Order Info</th>
                                    <th className="pb-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Customer</th>
                                    <th className="pb-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Order Value</th>
                                    <th className="pb-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Live Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {recentOrders.map(order => (
                                    <tr key={order._id} className="group hover:bg-surface-soft transition-colors">
                                        <td className="py-6">
                                            <p className="text-text font-black tracking-tighter italic text-lg mb-1">#{order._id.slice(-8).toUpperCase()}</p>
                                            <p className="text-text-muted text-[10px] uppercase font-black">{new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                        </td>
                                        <td className="py-6">
                                            <p className="text-text font-bold tracking-tight">{order.userId?.name || 'Anonymous'}</p>
                                            <p className="text-text-muted text-[10px] uppercase font-black truncate max-w-[150px]">{order.deliveryAddress}</p>
                                        </td>
                                        <td className="py-6">
                                            <p className="text-text font-black text-xl italic tracking-tighter">₹{order.totalAmount}</p>
                                            <p className="text-text-muted text-[10px] uppercase font-black">{order.items.length} items</p>
                                        </td>
                                        <td className="py-6">
                                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${statusColors[order.status] || ''}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
