import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import API from '../../api';
import { FiClock } from 'react-icons/fi';
import { MdListAlt } from 'react-icons/md';
import toast from 'react-hot-toast';

const statusSteps = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered'];
const statusColors = {
    'Pending': 'bg-yellow-100 text-yellow-700 border-yellow-200',
    'Preparing': 'bg-blue-100 text-blue-700 border-blue-200',
    'Out for Delivery': 'bg-purple-100 text-purple-700 border-purple-200',
    'Delivered': 'bg-green-100 text-green-700 border-green-200',
    'Cancelled': 'bg-red-100 text-red-700 border-red-200',
};

export default function ManageOrders() {
    const [orders, setOrders] = useState([]);
    const [filter, setFilter] = useState('All');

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

    const filtered = filter === 'All' ? orders : orders.filter(o => o.status === filter);

    return (
        <AdminLayout>
            <h1 className="text-2xl font-bold text-text mb-6">Manage Orders</h1>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-6">
                {['All', ...statusSteps, 'Cancelled'].map(s => (
                    <button
                        key={s}
                        onClick={() => setFilter(s)}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border-none
              ${filter === s ? 'bg-primary text-white' : 'bg-white text-text-light hover:bg-primary/5'}`}
                    >
                        {s} {s !== 'All' && `(${orders.filter(o => o.status === s).length})`}
                    </button>
                ))}
            </div>

            {filtered.length === 0 ? (
                <div className="text-center py-16">
                    <MdListAlt className="text-text-muted text-5xl mx-auto mb-3" />
                    <p className="text-text-muted">No orders found</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {filtered.map(order => (
                        <div key={order._id} className={`bg-white rounded-xl p-5 shadow-sm border-l-4 ${statusColors[order.status]?.split(' ').pop() || 'border-gray-200'}`}>
                            <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                                <div>
                                    <p className="font-bold text-text">#{order._id.slice(-8).toUpperCase()}</p>
                                    <p className="text-text-muted text-xs flex items-center gap-1 mt-1">
                                        <FiClock className="text-xs" />
                                        {new Date(order.createdAt).toLocaleDateString('en-IN', {
                                            day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                                        })}
                                    </p>
                                    <p className="text-text-light text-xs mt-0.5">Customer: {order.userId?.name || 'Unknown'} ({order.userId?.email || ''})</p>
                                </div>
                                <div className="text-right">
                                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${statusColors[order.status] || ''}`}>
                                        {order.status}
                                    </span>
                                    <p className="text-primary font-extrabold text-lg mt-1">₹{order.totalAmount}</p>
                                </div>
                            </div>

                            {/* Items */}
                            <div className="bg-surface-dark rounded-lg p-3 mb-3">
                                {order.items.map((item, idx) => (
                                    <div key={idx} className="flex justify-between text-sm py-0.5">
                                        <span className="text-text-light">{item.name} × {item.quantity}</span>
                                        <span className="text-text font-medium">₹{item.price * item.quantity}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="text-xs text-text-muted">
                                    <strong>Address:</strong> {order.deliveryAddress} | <strong>Payment:</strong> {order.paymentMethod}
                                </div>

                                {/* Status Actions */}
                                {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
                                    <div className="flex gap-2">
                                        <select
                                            value={order.status}
                                            onChange={(e) => updateStatus(order._id, e.target.value)}
                                            className="px-3 py-1.5 border border-border rounded-lg text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 cursor-pointer bg-white"
                                        >
                                            {statusSteps.map(s => (
                                                <option key={s} value={s}>{s}</option>
                                            ))}
                                        </select>
                                        <button
                                            onClick={() => updateStatus(order._id, 'Cancelled')}
                                            className="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-semibold hover:bg-red-100 cursor-pointer border-none"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
