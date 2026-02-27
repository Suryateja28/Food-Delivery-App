import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import API from '../api';
import {
    FiMapPin,
    FiCreditCard,
    FiDollarSign,
    FiCheckCircle,
    FiShield,
    FiLock,
    FiArrowRight,
} from 'react-icons/fi';
import { MdRestaurant } from 'react-icons/md';
import toast from 'react-hot-toast';

// Dynamically load Razorpay script
function loadRazorpayScript() {
    return new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
}

export default function Checkout() {
    const { cart, clearCart } = useCart();
    const navigate = useNavigate();
    const [address, setAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [loading, setLoading] = useState(false);

    // ── COD Flow ──────────────────────────────────────────────
    const handleCODOrder = async () => {
        try {
            await API.post('/orders', { deliveryAddress: address, paymentMethod: 'COD' });
            clearCart();
            toast.success('Order placed successfully!');
            navigate('/orders');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to place order');
        }
    };

    // ── Razorpay Online Payment Flow ──────────────────────────
    const handleRazorpayPayment = async () => {
        const loaded = await loadRazorpayScript();
        if (!loaded) {
            toast.error('Failed to load payment gateway. Please check your internet connection.');
            return;
        }

        let razorpayData;
        try {
            const { data } = await API.post('/payment/create-order', {
                deliveryAddress: address,
            });
            razorpayData = data;
        } catch (err) {
            toast.error(err.response?.data?.message || 'Could not initiate payment');
            return;
        }

        const options = {
            key: razorpayData.keyId,
            amount: razorpayData.amount,
            currency: razorpayData.currency,
            name: 'ZomatoPro',
            description: 'Food Order Payment',
            image: 'https://img.icons8.com/color/96/000000/restaurant.png',
            order_id: razorpayData.razorpayOrderId,
            handler: async function (response) {
                try {
                    await API.post('/payment/verify', {
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_signature: response.razorpay_signature,
                        deliveryAddress: address,
                    });
                    clearCart();
                    toast.success('🎉 Payment successful! Order placed.');
                    navigate('/orders');
                } catch (err) {
                    toast.error(err.response?.data?.message || 'Payment verification failed');
                }
            },
            prefill: {
                name: '',
                email: '',
                contact: '',
            },
            theme: {
                color: '#EF4444',
            },
            modal: {
                ondismiss: () => {
                    toast('Payment cancelled', { icon: '⚠️' });
                    setLoading(false);
                },
            },
        };

        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', function (response) {
            toast.error(`Payment failed: ${response.error.description}`);
            setLoading(false);
        });

        rzp.open();
    };

    const handleOrder = async (e) => {
        e.preventDefault();
        if (!address.trim()) {
            toast.error('Please enter delivery address');
            return;
        }
        setLoading(true);
        try {
            if (paymentMethod === 'COD') {
                await handleCODOrder();
            } else {
                await handleRazorpayPayment();
            }
        } finally {
            if (paymentMethod === 'COD') setLoading(false);
        }
    };

    if (!cart.items || cart.items.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div className="min-h-screen bg-surface py-12 transition-colors duration-300">
            <div className="max-w-5xl mx-auto px-4">
                <div className="flex items-center gap-6 mb-10">
                    <h1 className="text-4xl font-black italic tracking-tighter text-text whitespace-nowrap uppercase">Checkout</h1>
                    <div className="h-[1px] w-full bg-gradient-to-r from-border to-transparent" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
                    {/* ── Form ── */}
                    <form onSubmit={handleOrder} className="md:col-span-3 space-y-8">
                        {/* Delivery Address */}
                        <div className="bg-card rounded-[32px] p-8 shadow-2xl border border-border">
                            <h2 className="text-xl font-black italic tracking-tighter text-text mb-6 uppercase flex items-center gap-3">
                                <FiMapPin className="text-primary" /> Delivery Address
                            </h2>
                            <textarea
                                value={address}
                                onChange={e => setAddress(e.target.value)}
                                required
                                rows={4}
                                className="w-full bg-surface-soft border border-border rounded-2xl px-5 py-4 text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm resize-none placeholder:text-text-muted/20"
                                placeholder="Enter your full delivery address where you'd like to receive your food..."
                            />
                        </div>

                        {/* Payment Method */}
                        <div className="bg-card rounded-[32px] p-8 shadow-2xl border border-border">
                            <h2 className="text-xl font-black italic tracking-tighter text-text mb-6 uppercase flex items-center gap-3">
                                <FiCreditCard className="text-primary" /> Payment Method
                            </h2>
                            <div className="space-y-4">
                                {/* Cash on Delivery */}
                                <label className={`flex items-center justify-between p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${paymentMethod === 'COD' ? 'border-primary bg-primary/5' : 'border-border bg-surface-soft hover:border-text/20'}`}>
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${paymentMethod === 'COD' ? 'bg-primary text-white' : 'bg-surface-hover text-text-muted'}`}>
                                            <FiDollarSign className="text-xl" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-text tracking-tight">Cash on Delivery</p>
                                            <p className="text-text-muted text-[10px] uppercase font-black">Pay when your food arrives</p>
                                        </div>
                                    </div>
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="COD"
                                        checked={paymentMethod === 'COD'}
                                        onChange={() => setPaymentMethod('COD')}
                                        className="w-5 h-5 accent-primary"
                                    />
                                </label>

                                {/* Razorpay Online */}
                                <label className={`flex items-center justify-between p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${paymentMethod === 'Online' ? 'border-primary bg-primary/5' : 'border-border bg-surface-soft hover:border-text/20'}`}>
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${paymentMethod === 'Online' ? 'bg-primary text-white' : 'bg-surface-hover text-text-muted'}`}>
                                            <FiCreditCard className="text-xl" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-text tracking-tight flex items-center gap-2">
                                                Online Payment
                                                <span className="text-[8px] bg-eatsure-green text-white px-2 py-0.5 rounded-full font-black uppercase tracking-widest">Speedy</span>
                                            </p>
                                            <p className="text-text-muted text-[10px] uppercase font-black">UPI, Cards, and Net Banking</p>
                                        </div>
                                    </div>
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="Online"
                                        checked={paymentMethod === 'Online'}
                                        onChange={() => setPaymentMethod('Online')}
                                        className="w-5 h-5 accent-primary"
                                    />
                                </label>
                            </div>
                        </div>

                        {/* Place Order Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-5 bg-primary text-white font-black uppercase tracking-widest rounded-3xl hover:bg-primary-dark transition-all disabled:opacity-50 cursor-pointer shadow-2xl shadow-primary/30 border-none flex items-center justify-center gap-3 overflow-hidden group"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    {paymentMethod === 'Online' ? <FiLock className="text-xl" /> : <FiCheckCircle className="text-xl" />}
                                    {paymentMethod === 'Online' ? `Pay ₹${cart.totalAmount} Securely` : `Confirm Order – ₹${cart.totalAmount}`}
                                    <FiArrowRight className="text-xl group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    {/* ── Order Summary ── */}
                    <div className="md:col-span-2">
                        <div className="bg-card rounded-[32px] p-8 shadow-2xl border border-border sticky top-28">
                            <h2 className="text-xl font-black italic tracking-tighter text-text mb-6 uppercase">Order Summary</h2>
                            <div className="space-y-4 mb-8">
                                {cart.items.map(item => {
                                    const food = item.foodId;
                                    if (!food) return null;
                                    return (
                                        <div key={food._id} className="flex justify-between items-center text-sm">
                                            <div className="flex flex-col">
                                                <span className="text-text font-bold tracking-tight">{food.name}</span>
                                                <span className="text-[10px] text-text-muted font-black uppercase">Qty: {item.quantity}</span>
                                            </div>
                                            <span className="text-text font-black tracking-tighter italic">₹{food.price * item.quantity}</span>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="border-t border-border pt-6 mb-8 flex justify-between items-center text-text">
                                <span className="text-text-muted font-black text-xs uppercase tracking-widest">To Pay</span>
                                <span className="text-text font-black text-3xl tracking-tighter italic">₹{cart.totalAmount}</span>
                            </div>

                            <div className="bg-surface-soft p-4 rounded-2xl border border-border flex items-center gap-3">
                                <FiShield className="text-eatsure-green text-xl shrink-0" />
                                <div>
                                    <p className="text-text font-black uppercase text-[10px] tracking-wider mb-0.5">Secure Transaction</p>
                                    <p className="text-[9px] text-text-muted">Your data is secured with SSL encryption.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
