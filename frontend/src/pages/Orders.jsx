import React, { useState, useEffect } from 'react';
import API from '../api';
import { FiPackage, FiClock, FiCreditCard, FiDollarSign, FiChevronRight, FiMapPin } from 'react-icons/fi';
import { MdRestaurant, MdKeyboardArrowRight } from 'react-icons/md';

const statusColors = {
    'Pending': 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
    'Preparing': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    'Out for Delivery': 'bg-purple-500/10 text-purple-600 border-purple-500/20',
    'Delivered': 'bg-green-500/10 text-green-600 border-green-500/20',
    'Cancelled': 'bg-red-500/10 text-red-600 border-red-500/20',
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
            <div className="min-h-screen bg-surface">
                <div className="max-w-4xl mx-auto px-4 py-12 space-y-6">
                    <div className="h-10 w-48 bg-surface-soft rounded-lg animate-pulse" />
                    {[1, 2, 3].map(i => <div key={i} className="bg-surface-soft rounded-[32px] h-64 animate-pulse" />)}
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-surface py-12 transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-4">
                <div className="flex items-center gap-6 mb-10">
                    <h1 className="text-4xl font-black italic tracking-tighter text-text whitespace-nowrap uppercase">Order History</h1>
                    <div className="h-[1px] w-full bg-gradient-to-r from-border to-transparent" />
                </div>

                {orders.length === 0 ? (
                    <div className="text-center py-20 bg-card rounded-[40px] border border-border shadow-xl">
                        <div className="w-20 h-20 bg-surface-soft rounded-full flex items-center justify-center mx-auto mb-6">
                            <FiPackage className="text-primary text-3xl" />
                        </div>
                        <h2 className="text-xl font-black italic tracking-tighter text-text mb-2 uppercase">No orders yet</h2>
                        <p className="text-text-muted text-sm font-medium">Your delicious journey starts once you place an order!</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map(order => (
                            <div key={order._id} className="bg-card rounded-[32px] p-8 shadow-xl border border-border hover:border-text/10 transition-all flex flex-col md:flex-row gap-8">
                                {/* Order Info */}
                                <div className="flex-1">
                                    <div className="flex flex-wrap items-center gap-3 mb-6">
                                        <div className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${statusColors[order.status] || 'bg-white/5 text-white/50 border-white/10'}`}>
                                            {order.status}
                                        </div>
                                        {order.status === 'Preparing' && (
                                            <div className="flex items-center gap-2 text-primary animate-pulse">
                                                <div className="w-2 h-2 rounded-full bg-primary" />
                                                <span className="text-[10px] font-bold uppercase tracking-wider">Chef is working on it</span>
                                            </div>
                                        )}
                                    </div>

                                    <h3 className="text-text text-lg font-bold mb-4 tracking-tight">#{order._id.slice(-8).toUpperCase()}</h3>

                                    <div className="space-y-3 mb-6">
                                        {order.items.map((item, idx) => (
                                            <div key={idx} className="flex justify-between items-center bg-surface-soft p-3 rounded-2xl border border-border">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-xl bg-surface-hover flex items-center justify-center overflow-hidden">
                                                        <MdRestaurant className="text-text-muted opacity-30" />
                                                    </div>
                                                    <div>
                                                        <span className="text-text text-sm font-bold tracking-tight block leading-tight">{item.name}</span>
                                                        <span className="text-text-muted text-[10px] uppercase font-black">Quantity: {item.quantity}</span>
                                                    </div>
                                                </div>
                                                <span className="text-text font-black italic tracking-tighter">₹{item.price * item.quantity}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-3 text-text-muted text-xs font-bold">
                                        <FiMapPin className="text-primary" />
                                        <span className="truncate">{order.deliveryAddress}</span>
                                    </div>
                                </div>

                                {/* Order Status & Payment */}
                                <div className="md:w-64 flex flex-col justify-between border-t md:border-t-0 md:border-l border-border pt-6 md:pt-0 md:pl-8">
                                    <div className="mb-6">
                                        <p className="text-text-muted text-[10px] font-black uppercase tracking-widest mb-1">Placed On</p>
                                        <p className="text-text font-bold text-sm">
                                            {new Date(order.createdAt).toLocaleDateString('en-IN', {
                                                day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
                                            })}
                                        </p>
                                    </div>

                                    <div className="mb-6">
                                        <p className="text-text-muted text-[10px] font-black uppercase tracking-widest mb-2">Payment Info</p>
                                        <div className="flex items-center gap-3 bg-surface-soft p-3 rounded-2xl border border-border">
                                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                                {order.paymentMethod === 'Online' ? <FiCreditCard className="text-primary text-xs" /> : <FiDollarSign className="text-primary text-xs" />}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-text text-[11px] font-bold tracking-tight leading-none mb-1">{order.paymentMethod}</span>
                                                <span className={`text-[9px] font-black uppercase tracking-widest ${order.paymentStatus === 'Paid' ? 'text-green-500' : 'text-yellow-600'}`}>
                                                    {order.paymentStatus || 'Pending'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <p className="text-text-muted text-[10px] font-black uppercase tracking-widest mb-1">Total Paid</p>
                                        <p className="text-text font-black text-3xl tracking-tighter italic">₹{order.totalAmount}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
