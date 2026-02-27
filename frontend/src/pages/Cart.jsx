import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FiMinus, FiPlus, FiTrash2, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { MdRestaurant } from 'react-icons/md';
import toast from 'react-hot-toast';

export default function Cart() {
    const { cart, updateQuantity, removeFromCart } = useCart();
    const navigate = useNavigate();

    const handleQuantityChange = async (foodId, newQty) => {
        if (newQty < 1) {
            await removeFromCart(foodId);
            toast.success('Item removed');
            return;
        }
        await updateQuantity(foodId, newQty);
    };

    const handleRemove = async (foodId) => {
        await removeFromCart(foodId);
        toast.success('Item removed');
    };

    if (!cart.items || cart.items.length === 0) {
        return (
            <div className="min-h-[80vh] bg-surface flex items-center justify-center">
                <div className="text-center p-12 bg-card rounded-[40px] border border-border shadow-2xl">
                    <div className="w-24 h-24 bg-surface-soft rounded-full flex items-center justify-center mx-auto mb-6">
                        <FiShoppingBag className="text-primary text-4xl" />
                    </div>
                    <h2 className="text-2xl font-black italic tracking-tighter text-text mb-2 uppercase">Your cart is empty</h2>
                    <p className="text-text-muted text-sm mb-8 font-medium">Add some delicious items from our restaurants</p>
                    <Link to="/" className="inline-flex items-center gap-3 px-8 py-3 bg-text text-surface rounded-full font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all no-underline text-xs shadow-xl">
                        Browse Restaurants <FiArrowRight className="text-lg" />
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-surface py-12 transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-4">
                <div className="flex items-center gap-6 mb-10">
                    <h1 className="text-4xl font-black italic tracking-tighter text-text whitespace-nowrap uppercase">Your Cart</h1>
                    <div className="h-[1px] w-full bg-gradient-to-r from-border to-transparent" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {cart.items.map(item => {
                            const food = item.foodId;
                            if (!food) return null;
                            return (
                                <div key={food._id} className="bg-card rounded-3xl p-5 flex gap-5 shadow-lg border border-border hover:border-text/10 transition-all group">
                                    <div className="w-24 h-24 flex-shrink-0 rounded-2xl overflow-hidden bg-surface-soft">
                                        {food.image ? (
                                            <img src={food.image} alt={food.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-white/5">
                                                <MdRestaurant className="text-2xl text-white/20" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 flex flex-col justify-center">
                                        <h3 className="font-bold text-text tracking-tight mb-1">{food.name}</h3>
                                        <p className="text-primary font-black text-xl tracking-tighter italic">₹{food.price}</p>
                                    </div>
                                    <div className="flex flex-col items-end justify-between py-1">
                                        <button
                                            onClick={() => handleRemove(food._id)}
                                            className="text-text-muted opacity-30 hover:opacity-100 hover:text-primary transition-all cursor-pointer border-none bg-transparent p-1"
                                        >
                                            <FiTrash2 className="text-lg" />
                                        </button>
                                        <div className="flex items-center gap-4 bg-surface-soft p-1 rounded-full border border-border backdrop-blur-md">
                                            <button
                                                onClick={() => handleQuantityChange(food._id, item.quantity - 1)}
                                                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-text hover:text-surface transition-all cursor-pointer border-none bg-transparent text-text"
                                            >
                                                <FiMinus className="text-xs" />
                                            </button>
                                            <span className="w-4 text-center text-xs font-black text-text">{item.quantity}</span>
                                            <button
                                                onClick={() => handleQuantityChange(food._id, item.quantity + 1)}
                                                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-text hover:text-surface transition-all cursor-pointer border-none bg-transparent text-text"
                                            >
                                                <FiPlus className="text-xs" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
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

                            <div className="border-t border-border pt-6 mb-8 flex justify-between items-center">
                                <span className="text-text-muted font-black text-xs uppercase tracking-widest">Total Pay</span>
                                <span className="text-text font-black text-3xl tracking-tighter italic">₹{cart.totalAmount}</span>
                            </div>

                            <button
                                onClick={() => navigate('/checkout')}
                                className="w-full py-4 bg-primary text-white font-black uppercase tracking-widest rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 border-none cursor-pointer flex items-center justify-center gap-3 group"
                            >
                                Checkout <FiArrowRight className="text-xl group-hover:translate-x-1 transition-transform" />
                            </button>

                            <p className="mt-4 text-[10px] text-center text-white/30 font-bold uppercase tracking-wider">Secure SSL Encrypted Payment</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
