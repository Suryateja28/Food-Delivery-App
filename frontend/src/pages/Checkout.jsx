import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import API from '../api';
import { FiMapPin, FiCreditCard, FiDollarSign, FiCheckCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function Checkout() {
    const { cart, clearCart } = useCart();
    const navigate = useNavigate();
    const [address, setAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [loading, setLoading] = useState(false);

    const handleOrder = async (e) => {
        e.preventDefault();
        if (!address.trim()) {
            toast.error('Please enter delivery address');
            return;
        }
        setLoading(true);
        try {
            await API.post('/orders', { deliveryAddress: address, paymentMethod });
            clearCart();
            toast.success('Order placed successfully!');
            navigate('/orders');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to place order');
        } finally {
            setLoading(false);
        }
    };

    if (!cart.items || cart.items.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div className="min-h-screen bg-surface-dark">
            <div className="max-w-3xl mx-auto px-4 py-8">
                <h1 className="text-2xl font-bold text-text mb-6">Checkout</h1>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                    {/* Form */}
                    <form onSubmit={handleOrder} className="md:col-span-3 space-y-6">
                        {/* Delivery Address */}
                        <div className="bg-white rounded-xl p-6 shadow-sm">
                            <h2 className="font-bold text-text mb-4 flex items-center gap-2">
                                <FiMapPin className="text-primary" /> Delivery Address
                            </h2>
                            <textarea
                                value={address}
                                onChange={e => setAddress(e.target.value)}
                                required
                                rows={3}
                                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm resize-none"
                                placeholder="Enter your full delivery address..."
                            />
                        </div>

                        {/* Payment Method */}
                        <div className="bg-white rounded-xl p-6 shadow-sm">
                            <h2 className="font-bold text-text mb-4 flex items-center gap-2">
                                <FiCreditCard className="text-primary" /> Payment Method
                            </h2>
                            <div className="space-y-3">
                                <label className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${paymentMethod === 'COD' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'}`}>
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="COD"
                                        checked={paymentMethod === 'COD'}
                                        onChange={() => setPaymentMethod('COD')}
                                        className="accent-primary"
                                    />
                                    <FiDollarSign className="text-lg text-primary" />
                                    <div>
                                        <p className="font-medium text-text text-sm">Cash on Delivery</p>
                                        <p className="text-text-muted text-xs">Pay when you receive your order</p>
                                    </div>
                                </label>
                                <label className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${paymentMethod === 'Online' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'}`}>
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="Online"
                                        checked={paymentMethod === 'Online'}
                                        onChange={() => setPaymentMethod('Online')}
                                        className="accent-primary"
                                    />
                                    <FiCreditCard className="text-lg text-primary" />
                                    <div>
                                        <p className="font-medium text-text text-sm">Online Payment</p>
                                        <p className="text-text-muted text-xs">Pay securely online (mock)</p>
                                    </div>
                                </label>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-all disabled:opacity-50 cursor-pointer text-sm border-none flex items-center justify-center gap-2"
                        >
                            {loading ? 'Placing Order...' : <><FiCheckCircle /> Place Order – ₹{cart.totalAmount}</>}
                        </button>
                    </form>

                    {/* Order Summary */}
                    <div className="md:col-span-2">
                        <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
                            <h2 className="font-bold text-text mb-4">Order Summary</h2>
                            <div className="space-y-2 mb-4">
                                {cart.items.map(item => {
                                    const food = item.foodId;
                                    if (!food) return null;
                                    return (
                                        <div key={food._id} className="flex justify-between text-sm">
                                            <span className="text-text-light">{food.name} × {item.quantity}</span>
                                            <span className="text-text font-medium">₹{food.price * item.quantity}</span>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="border-t border-border pt-3 flex justify-between">
                                <span className="font-bold text-text">Total</span>
                                <span className="font-extrabold text-primary text-lg">₹{cart.totalAmount}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
