import React, { useState, useEffect } from 'react';
import API from '../api';
import { FiPackage, FiClock } from 'react-icons/fi';

const statusColors = {
    'Pending': 'bg-yellow-100 text-yellow-700',
    'Preparing': 'bg-blue-100 text-blue-700',
    'Out for Delivery': 'bg-purple-100 text-purple-700',
    'Delivered': 'bg-green-100 text-green-700',
    'Cancelled': 'bg-red-100 text-red-700',
};

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await API.get('/orders/user');
            setOrders(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-surface-dark">
                <div className="max-w-3xl mx-auto px-4 py-8 space-y-4">
                    {[1, 2, 3].map(i => <div key={i} className="bg-white rounded-xl h-40 animate-pulse" />)}
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-surface-dark">
            <div className="max-w-3xl mx-auto px-4 py-8">
                <h1 className="text-2xl font-bold text-text mb-6">Order History</h1>

                {orders.length === 0 ? (
                    <div className="text-center py-16">
                        <FiPackage className="text-text-muted text-5xl mx-auto mb-3" />
                        <p className="text-text-muted text-lg">No orders yet</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {orders.map(order => (
                            <div key={order._id} className="bg-white rounded-xl p-5 shadow-sm">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <p className="text-xs text-text-muted mb-1 flex items-center gap-1">
                                            <FiClock className="text-xs" />
                                            {new Date(order.createdAt).toLocaleDateString('en-IN', {
                                                day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                                            })}
                                        </p>
                                        <p className="text-xs text-text-muted">#{order._id.slice(-8).toUpperCase()}</p>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[order.status] || 'bg-gray-100 text-gray-700'}`}>
                                        {order.status}
                                    </span>
                                </div>

                                <div className="space-y-1 mb-3">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between text-sm">
                                            <span className="text-text-light">{item.name} × {item.quantity}</span>
                                            <span className="text-text font-medium">₹{item.price * item.quantity}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="border-t border-border pt-3 flex justify-between items-center">
                                    <div className="text-xs text-text-muted">
                                        <span className="font-medium">{order.paymentMethod}</span> • {order.deliveryAddress}
                                    </div>
                                    <span className="font-bold text-primary">₹{order.totalAmount}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
