import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FiMapPin, FiArrowLeft, FiPlus, FiCheck } from 'react-icons/fi';
import { MdRestaurant } from 'react-icons/md';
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
            <div className="min-h-screen bg-surface-dark">
                <div className="h-64 bg-gray-200 animate-pulse" />
                <div className="max-w-5xl mx-auto px-4 py-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[1, 2, 3, 4].map(i => <div key={i} className="h-32 bg-white rounded-xl animate-pulse" />)}
                    </div>
                </div>
            </div>
        );
    }

    if (!restaurant) {
        return (
            <div className="min-h-screen bg-surface-dark flex items-center justify-center">
                <p className="text-text-muted text-lg">Restaurant not found</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-surface-dark">
            {/* Restaurant Header */}
            <div className="relative h-64 bg-gradient-to-br from-secondary to-primary">
                {restaurant.image && (
                    <img
                        src={restaurant.image}
                        alt={restaurant.name}
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000'; }}
                        className="w-full h-full object-cover opacity-40"
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 max-w-5xl mx-auto">
                    <Link to="/" className="inline-flex items-center gap-1 text-white/70 hover:text-white text-sm no-underline mb-3">
                        <FiArrowLeft /> Back to restaurants
                    </Link>
                    <h1 className="text-3xl font-extrabold text-white mb-1">{restaurant.name}</h1>
                    <p className="text-white/70 text-sm mb-1">{restaurant.description}</p>
                    {restaurant.address && (
                        <div className="flex items-center gap-1 text-white/50 text-xs">
                            <FiMapPin /> {restaurant.address}
                        </div>
                    )}
                </div>
            </div>

            {/* Menu */}
            <div className="max-w-5xl mx-auto px-4 py-8">
                {Object.keys(categories).length === 0 ? (
                    <div className="text-center py-16">
                        <MdRestaurant className="text-text-muted text-5xl mx-auto mb-3" />
                        <p className="text-text-muted text-lg">No items available</p>
                    </div>
                ) : (
                    Object.entries(categories).map(([category, items]) => (
                        <div key={category} className="mb-8">
                            <h2 className="text-lg font-bold text-text mb-4 border-b border-border pb-2">{category}</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {items.map(food => (
                                    <div key={food._id} className="bg-white rounded-xl p-4 flex gap-4 shadow-sm hover:shadow-md transition-shadow">
                                        <div className="w-28 h-28 flex-shrink-0 rounded-lg overflow-hidden bg-surface-dark">
                                            {food.image ? (
                                                <img
                                                    src={food.image}
                                                    alt={food.name}
                                                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'; }}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                                                    <MdRestaurant className="text-2xl text-primary/40" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div>
                                                <h3 className="font-semibold text-text">{food.name}</h3>
                                                <p className="text-primary font-bold text-lg mt-1">₹{food.price}</p>
                                            </div>
                                            <button
                                                onClick={() => handleAddToCart(food._id)}
                                                className={`self-start flex items-center gap-1 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all cursor-pointer border-none
                          ${addedItems[food._id]
                                                        ? 'bg-success text-white'
                                                        : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'
                                                    }`}
                                            >
                                                {addedItems[food._id] ? <><FiCheck /> Added</> : <><FiPlus /> Add</>}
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
