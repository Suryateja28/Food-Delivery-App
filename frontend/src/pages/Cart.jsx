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
            <div className="min-h-screen bg-surface-dark flex items-center justify-center">
                <div className="text-center">
                    <FiShoppingBag className="text-text-muted text-6xl mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-text mb-2">Your cart is empty</h2>
                    <p className="text-text-muted text-sm mb-6">Add some delicious items from our restaurants</p>
                    <Link to="/" className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-all no-underline text-sm">
                        Browse Restaurants <FiArrowRight />
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-surface-dark">
            <div className="max-w-3xl mx-auto px-4 py-8">
                <h1 className="text-2xl font-bold text-text mb-6">Your Cart</h1>

                <div className="space-y-3 mb-6">
                    {cart.items.map(item => {
                        const food = item.foodId;
                        if (!food) return null;
                        return (
                            <div key={food._id} className="bg-white rounded-xl p-4 flex gap-4 shadow-sm">
                                <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-surface-dark">
                                    {food.image ? (
                                        <img src={food.image} alt={food.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                                            <MdRestaurant className="text-xl text-primary/40" />
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-text">{food.name}</h3>
                                    <p className="text-primary font-bold">₹{food.price}</p>
                                </div>
                                <div className="flex flex-col items-end justify-between">
                                    <button
                                        onClick={() => handleRemove(food._id)}
                                        className="text-text-muted hover:text-danger transition-colors cursor-pointer border-none bg-transparent p-1"
                                    >
                                        <FiTrash2 className="text-sm" />
                                    </button>
                                    <div className="flex items-center gap-2 bg-surface-dark rounded-lg">
                                        <button
                                            onClick={() => handleQuantityChange(food._id, item.quantity - 1)}
                                            className="w-8 h-8 flex items-center justify-center rounded-l-lg hover:bg-primary hover:text-white transition-all cursor-pointer border-none bg-transparent text-text"
                                        >
                                            <FiMinus className="text-sm" />
                                        </button>
                                        <span className="w-8 text-center text-sm font-semibold text-text">{item.quantity}</span>
                                        <button
                                            onClick={() => handleQuantityChange(food._id, item.quantity + 1)}
                                            className="w-8 h-8 flex items-center justify-center rounded-r-lg hover:bg-primary hover:text-white transition-all cursor-pointer border-none bg-transparent text-text"
                                        >
                                            <FiPlus className="text-sm" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Order Summary */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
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
                    <div className="border-t border-border pt-3 flex justify-between items-center">
                        <span className="font-bold text-text text-lg">Total</span>
                        <span className="font-extrabold text-primary text-xl">₹{cart.totalAmount}</span>
                    </div>
                    <button
                        onClick={() => navigate('/checkout')}
                        className="w-full mt-4 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-all cursor-pointer text-sm border-none flex items-center justify-center gap-2"
                    >
                        Proceed to Checkout <FiArrowRight />
                    </button>
                </div>
            </div>
        </div>
    );
}
