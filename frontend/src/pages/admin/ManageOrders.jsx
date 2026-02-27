import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import API from '../../api';
import { FiClock, FiSearch, FiPackage, FiMapPin, FiChevronRight } from 'react-icons/fi';
import { MdListAlt } from 'react-icons/md';
import toast from 'react-hot-toast';

const statusSteps = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered'];
const statusColors = {
    'Pending': 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
    'Preparing': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    'Out for Delivery': 'bg-purple-500/10 text-purple-600 border-purple-500/20',
    'Delivered': 'bg-green-500/10 text-green-600 border-green-500/20',
    'Cancelled': 'bg-red-500/10 text-red-600 border-red-500/20',
};

export default function ManageOrders() {
    const [orders, setOrders] = useState([]);
    const [filter, setFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => { fetchOrders(); }, []);

    const fetchOrders = async () => {
        try {
            const res = await API.get('/orders/admin');
            setOrders(res.data);
        } catch (err) { console.error(err); }
    };

    const updateStatus = async (orderId, status) => {
        try {
            await API.put(`/orders/${orderId}/status`, { status });
            toast.success(`Status updated to ${status}`);
            fetchOrders();
        } catch (err) {
            toast.error('Failed to update status');
        }
    };

    const filtered = orders.filter(o => {
        const matchesFilter = filter === 'All' || o.status === filter;
        const matchesSearch = o._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (o.userId?.name || '').toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <AdminLayout>
            <div className="flex items-center gap-6 mb-10">
                <h1 className="text-4xl font-black italic tracking-tighter text-text whitespace-nowrap uppercase">Manage Orders</h1>
                <div className="h-[1px] w-full bg-gradient-to-r from-border to-transparent" />
            </div>

            {/* Controls */}
            <div className="flex flex-col lg:flex-row gap-6 mb-10">
                {/* Filters */}
                <div className="flex flex-wrap gap-2 flex-grow">
                    {['All', ...statusSteps, 'Cancelled'].map(s => (
                        <button
                            key={s}
                            onClick={() => setFilter(s)}
                            className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer border-2
                ${filter === s
                                    ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20'
                                    : 'bg-surface-soft border-border text-text-muted hover:border-text/20 hover:text-text'}`}
                        >
                            {s} {s !== 'All' && <span className="ml-2 bg-text/10 px-1.5 py-0.5 rounded-full">{orders.filter(o => o.status === s).length}</span>}
                        </button>
                    ))}
                </div>

                {/* Search */}
                <div className="relative w-full lg:w-72">
                    <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted opacity-30" />
                    <input
                        type="text"
                        placeholder="Search ID or Customer..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="w-full bg-surface-soft border border-border rounded-2xl pl-12 pr-5 py-3 text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-text-muted/30"
                    />
                </div>
            </div>

            {filtered.length === 0 ? (
                <div className="text-center py-24 bg-surface-soft rounded-[40px] border border-dashed border-border">
                    <MdListAlt className="text-text-muted opacity-10 text-7xl mx-auto mb-4" />
                    <p className="text-text-muted font-bold uppercase tracking-widest">No matching orders found</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {filtered.map(order => (
                        <div key={order._id} className="bg-card rounded-[32px] p-8 shadow-xl border border-border hover:border-text/10 transition-all flex flex-col md:flex-row gap-10">
                            {/* Left: Customer Info */}
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                                        <FiPackage className="text-primary text-xl" />
                                    </div>
                                    <div>
                                        <p className="text-text-muted font-black text-xs uppercase tracking-widest leading-none mb-1">Order ID</p>
                                        <p className="text-text font-bold tracking-tighter">#{order._id.slice(-8).toUpperCase()}</p>
                                    </div>
                                </div>

                                <div className="space-y-4 mb-6">
                                    <div className="flex items-center gap-3 bg-surface-soft p-4 rounded-2xl border border-border">
                                        <div className="w-10 h-10 rounded-xl bg-surface-hover flex items-center justify-center text-text-muted">
                                            <FiClock />
                                        </div>
                                        <div>
                                            <p className="text-text-muted text-[9px] font-black uppercase tracking-wider mb-0.5">Time Placed</p>
                                            <p className="text-text text-xs font-bold">
                                                {new Date(order.createdAt).toLocaleDateString('en-IN', {
                                                    day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
                                                })}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 bg-surface-soft p-4 rounded-2xl border border-border">
                                        <div className="w-10 h-10 rounded-xl bg-surface-hover flex items-center justify-center text-text-muted">
                                            <FiMapPin />
                                        </div>
                                        <div>
                                            <p className="text-text-muted text-[9px] font-black uppercase tracking-wider mb-0.5">Delivery To</p>
                                            <p className="text-text text-xs font-bold truncate max-w-[200px]">{order.deliveryAddress}</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest pl-2">Customer: <span className="text-text">{order.userId?.name || 'Unknown'}</span></p>
                            </div>

                            {/* Center: Items */}
                            <div className="flex-1 border-t md:border-t-0 md:border-x border-border pt-6 md:pt-0 md:px-10">
                                <p className="text-text-muted text-[10px] font-black uppercase tracking-widest mb-4">Order Items ({order.items.length})</p>
                                <div className="space-y-2">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between items-center text-sm">
                                            <span className="text-text font-bold">{item.name} <span className="text-primary text-[10px]">×{item.quantity}</span></span>
                                            <span className="text-text-muted font-black italic">₹{item.price * item.quantity}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-6 pt-4 border-t border-border flex justify-between items-center">
                                    <span className="text-text-muted text-[10px] font-black uppercase">Grand Total</span>
                                    <span className="text-text font-black text-2xl tracking-tighter italic text-primary">₹{order.totalAmount}</span>
                                </div>
                            </div>

                            {/* Right: Actions */}
                            <div className="md:w-64 flex flex-col justify-between pt-6 md:pt-0">
                                <div>
                                    <p className="text-text-muted text-[10px] font-black uppercase tracking-widest mb-3">Live Status</p>
                                    <div className={`inline-block px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border ${statusColors[order.status] || ''}`}>
                                        {order.status}
                                    </div>
                                </div>

                                <div className="mt-8 space-y-3">
                                    <p className="text-text-muted text-[10px] font-black uppercase tracking-widest mb-1">Process Order</p>
                                    <div className="flex gap-2">
                                        <select
                                            value={order.status}
                                            onChange={(e) => updateStatus(order._id, e.target.value)}
                                            className="flex-1 bg-surface border border-border rounded-xl px-4 py-2.5 text-xs text-text focus:outline-none focus:border-primary transition-all cursor-pointer font-bold uppercase tracking-wider"
                                        >
                                            {statusSteps.map(s => (
                                                <option key={s} value={s} className="bg-card">{s}</option>
                                            ))}
                                        </select>
                                        {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
                                            <button
                                                onClick={() => updateStatus(order._id, 'Cancelled')}
                                                className="bg-red-500/10 text-red-500 border border-red-500/20 px-4 py-2.5 rounded-xl hover:bg-red-500 hover:text-white transition-all cursor-pointer"
                                                title="Cancel Order"
                                            >
                                                ×
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
