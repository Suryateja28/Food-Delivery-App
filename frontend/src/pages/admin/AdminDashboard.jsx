import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import API from '../../api';
import { MdRestaurant, MdFastfood, MdListAlt, MdAttachMoney } from 'react-icons/md';

export default function AdminDashboard() {
    const [stats, setStats] = useState({ restaurants: 0, foods: 0, orders: 0, revenue: 0 });
    const [recentOrders, setRecentOrders] = useState([]);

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
        }
    };

    const statCards = [
        { label: 'Restaurants', value: stats.restaurants, icon: <MdRestaurant />, color: 'from-primary to-primary-dark' },
        { label: 'Food Items', value: stats.foods, icon: <MdFastfood />, color: 'from-accent to-orange-600' },
        { label: 'Total Orders', value: stats.orders, icon: <MdListAlt />, color: 'from-blue-500 to-blue-700' },
        { label: 'Revenue', value: `₹${stats.revenue}`, icon: <MdAttachMoney />, color: 'from-success to-green-700' },
    ];

    const statusColors = {
        'Pending': 'bg-yellow-100 text-yellow-700',
        'Preparing': 'bg-blue-100 text-blue-700',
        'Out for Delivery': 'bg-purple-100 text-purple-700',
        'Delivered': 'bg-green-100 text-green-700',
        'Cancelled': 'bg-red-100 text-red-700',
    };

    return (
        <AdminLayout>
            <h1 className="text-2xl font-bold text-text mb-6">Dashboard</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {statCards.map((card, i) => (
                    <div key={i} className={`bg-gradient-to-br ${card.color} rounded-xl p-5 text-white shadow-lg`}>
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-3xl opacity-80">{card.icon}</span>
                        </div>
                        <p className="text-2xl font-extrabold">{card.value}</p>
                        <p className="text-white/70 text-sm">{card.label}</p>
                    </div>
                ))}
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="font-bold text-text mb-4">Recent Orders</h2>
                {recentOrders.length === 0 ? (
                    <p className="text-text-muted text-sm">No orders yet</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-border">
                                    <th className="text-left py-2 text-text-muted font-medium">Order ID</th>
                                    <th className="text-left py-2 text-text-muted font-medium">Customer</th>
                                    <th className="text-left py-2 text-text-muted font-medium">Items</th>
                                    <th className="text-left py-2 text-text-muted font-medium">Total</th>
                                    <th className="text-left py-2 text-text-muted font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentOrders.map(order => (
                                    <tr key={order._id} className="border-b border-border/50">
                                        <td className="py-3 text-text-light">#{order._id.slice(-6).toUpperCase()}</td>
                                        <td className="py-3 text-text">{order.userId?.name || 'Unknown'}</td>
                                        <td className="py-3 text-text-light">{order.items.length} items</td>
                                        <td className="py-3 font-semibold text-text">₹{order.totalAmount}</td>
                                        <td className="py-3">
                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[order.status] || ''}`}>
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
