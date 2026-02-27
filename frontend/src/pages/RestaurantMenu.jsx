import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FiMapPin, FiArrowLeft, FiPlus, FiCheck, FiInfo } from 'react-icons/fi';
import { MdRestaurant, MdKeyboardArrowLeft } from 'react-icons/md';
import toast from 'react-hot-toast';

export default function RestaurantMenu() {
    const { id } = useParams();
    const [restaurant, setRestaurant] = useState(null);
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [addedItems, setAddedItems] = useState({});
    const { addToCart } = useCart();
    const { user } = useAuth();

    useEffect(() => {
        fetchData();
    }, [id]);

    const fetchData = async () => {
        try {
            const [restRes, foodRes] = await Promise.all([
                API.get(`/restaurants/${id}`),
                API.get(`/foods/${id}`)
            ]);
            setRestaurant(restRes.data);
            setFoods(foodRes.data.filter(f => f.isAvailable));
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = async (foodId) => {
        if (!user) {
            toast.error('Please login to add items to cart');
            return;
        }
        try {
            await addToCart(foodId);
            setAddedItems(prev => ({ ...prev, [foodId]: true }));
            toast.success('Added to cart!');
            setTimeout(() => setAddedItems(prev => ({ ...prev, [foodId]: false })), 1500);
        } catch (err) {
            toast.error('Failed to add to cart');
        }
    };

    // Group foods by category
    const categories = {};
    foods.forEach(f => {
        const cat = f.category || 'Other';
        if (!categories[cat]) categories[cat] = [];
        categories[cat].push(f);
    });

    if (loading) {
        return (
            <div className="min-h-screen bg-surface">
                <div className="h-64 bg-surface-soft animate-pulse" />
                <div className="max-w-5xl mx-auto px-4 py-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[1, 2, 3, 4].map(i => <div key={i} className="h-32 bg-surface-soft rounded-2xl animate-pulse" />)}
                    </div>
                </div>
            </div>
        );
    }

    if (!restaurant) {
        return (
            <div className="min-h-screen bg-surface flex items-center justify-center">
                <p className="text-text-muted text-lg">Restaurant not found</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-surface">
            {/* Restaurant Header */}
            <div className="relative h-72 border-b border-border transition-colors duration-300">
                {restaurant.image && (
                    <img
                        src={restaurant.image}
                        alt={restaurant.name}
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000'; }}
                        className="w-full h-full object-cover blur-sm opacity-30"
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />

                <div className="absolute inset-0 flex items-center justify-center pt-8">
                    <div className="max-w-4xl w-full px-4 flex flex-col md:flex-row items-center gap-8">
                        <div className="w-40 h-40 rounded-3xl overflow-hidden shadow-2xl border-4 border-border shrink-0 bg-surface-soft">
                            <img src={restaurant.image} className="w-full h-full object-cover" alt="" />
                        </div>
                        <div className="flex-1 text-center md:text-left">
                            <Link to="/" className="inline-flex items-center gap-1 text-primary hover:text-text text-xs font-bold no-underline mb-4 uppercase tracking-widest">
                                <MdKeyboardArrowLeft className="text-lg" /> Back to explore
                            </Link>
                            <h1 className="text-4xl font-black italic tracking-tighter text-text mb-2">{restaurant.name}</h1>
                            <p className="text-text-muted text-sm mb-4 max-w-xl font-medium">{restaurant.description || 'Delicious food curated for you.'}</p>
                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                                <div className="flex items-center gap-2 bg-surface-soft px-3 py-1.5 rounded-full border border-border text-xs font-bold backdrop-blur-md">
                                    <FiMapPin className="text-primary" /> {restaurant.address || 'Location Hidden'}
                                </div>
                                <div className="flex items-center gap-2 bg-eatsure-green/20 px-3 py-1.5 rounded-full border border-eatsure-green/30 text-xs font-bold text-eatsure-green backdrop-blur-md">
                                    <FiInfo /> Open Now
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Menu */}
            <div className="max-w-5xl mx-auto px-4 py-12">
                {Object.keys(categories).length === 0 ? (
                    <div className="text-center py-20 bg-surface-soft rounded-3xl border border-dashed border-border">
                        <MdRestaurant className="text-text-muted opacity-20 text-6xl mx-auto mb-4" />
                        <p className="text-text-muted text-lg font-bold italic tracking-tight">No items on the menu yet</p>
                    </div>
                ) : (
                    Object.entries(categories).map(([category, items]) => (
                        <div key={category} className="mb-12">
                            <div className="flex items-center gap-4 mb-6">
                                <h2 className="text-2xl font-black italic tracking-tighter text-text whitespace-nowrap uppercase">{category}</h2>
                                <div className="h-[1px] w-full bg-gradient-to-r from-border to-transparent" />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {items.map(food => (
                                    <div key={food._id} className="bg-card rounded-3xl p-5 flex gap-5 shadow-lg border border-border hover:border-primary/30 transition-all group">
                                        <div className="w-32 h-32 flex-shrink-0 rounded-2xl overflow-hidden bg-surface-soft relative">
                                            <img
                                                src={food.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'}
                                                alt={food.name}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                            />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between py-1">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.5)]" />
                                                    <h3 className="font-bold text-text tracking-tight">{food.name}</h3>
                                                </div>
                                                <p className="text-primary font-black text-xl tracking-tighter italic">₹{food.price}</p>
                                            </div>
                                            <button
                                                onClick={() => handleAddToCart(food._id)}
                                                className={`self-start flex items-center gap-2 px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-lg transition-all border-none cursor-pointer
                          ${addedItems[food._id]
                                                        ? 'bg-success text-white'
                                                        : 'bg-text text-surface hover:bg-primary hover:text-white'
                                                    }`}
                                            >
                                                {addedItems[food._id] ? <><FiCheck /> Added</> : <><FiPlus /> Add to Cart</>}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
