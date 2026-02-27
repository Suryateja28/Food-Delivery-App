import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import { FiSearch, FiMapPin, FiArrowRight, FiPercent } from 'react-icons/fi';
import { MdRestaurant, MdKeyboardArrowRight, MdKeyboardArrowLeft } from 'react-icons/md';

const categories = [
    { name: 'Homestyle Meals', icon: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100' },
    { name: 'Honest Bowls', icon: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=100' },
    { name: 'Pizzas', icon: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=100' },
    { name: 'Faasos', icon: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=100' },
    { name: 'Veg Meals', icon: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=100' },
    { name: 'Royal Biryani', icon: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=100' },
    { name: 'Burger', icon: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100' },
    { name: 'Beverages', icon: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=200' },
];

const banners = [
    { id: 1, img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800', title: 'Ramadan Specials', subtitle: 'Kebabs, Rich Gravies & More.' },
    { id: 2, img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800', title: 'BUY 1 GET 1 FREE', subtitle: 'From Oven Story' },
    { id: 3, img: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=800', title: 'INDULGENT WRAPS', subtitle: 'From Faasos' },
];

export default function Home() {
    const [restaurants, setRestaurants] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRestaurants();
    }, []);

    const fetchRestaurants = async () => {
        try {
            const res = await API.get('/restaurants');
            setRestaurants(res.data.filter(r => r.isActive));
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCategoryClick = (catName) => {
        if (selectedCategory === catName) {
            setSelectedCategory(null); // Toggle off
        } else {
            setSelectedCategory(catName);
        }
    };

    const filtered = restaurants.filter(r => {
        const matchesSearch = r.name.toLowerCase().includes(search.toLowerCase()) ||
            (r.description || '').toLowerCase().includes(search.toLowerCase());

        const matchesCategory = selectedCategory
            ? (r.description || '').toLowerCase().includes(selectedCategory.toLowerCase()) ||
            (r.name || '').toLowerCase().includes(selectedCategory.toLowerCase())
            : true;

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-surface text-text">
            {/* Delivery/Now Toggle Mock */}
            <div className="max-w-[1400px] mx-auto px-4 py-4 flex items-center gap-4">
                <div className="bg-surface-soft p-1 rounded-lg flex items-center gap-2 border border-border">
                    <button className="bg-surface-hover px-4 py-1 rounded text-xs font-bold transition-colors">Delivery</button>
                    <button className="px-4 py-1 rounded text-xs font-bold opacity-50">Now</button>
                </div>
                {selectedCategory && (
                    <button
                        onClick={() => setSelectedCategory(null)}
                        className="bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 animate-in fade-in zoom-in duration-300"
                    >
                        {selectedCategory} × Clear
                    </button>
                )}
            </div>

            {/* Banners Carousel */}
            <div className="max-w-[1400px] mx-auto px-4 mb-8 overflow-x-auto scroller-hidden">
                <div className="flex gap-4 pb-4">
                    {banners.map(b => (
                        <div key={b.id} className="min-w-[400px] md:min-w-[600px] h-[300px] relative rounded-3xl overflow-hidden group cursor-pointer">
                            <img src={b.img} className="w-full h-full object-cover brightness-75 group-hover:scale-105 transition-transform duration-700" alt="" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                                <h3 className="text-3xl font-black italic tracking-tighter mb-2">{b.title}</h3>
                                <p className="text-sm font-bold opacity-80">{b.subtitle}</p>
                                <button className="mt-4 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-2 rounded-full w-fit text-xs font-bold hover:bg-white hover:text-black transition-all">Order Now</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Category Section */}
            <div className="max-w-[1400px] mx-auto px-4 mb-12">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-text-muted">Choose From Trusted Restaurants in <span className="text-text">One Single Order</span></h2>
                    <button
                        onClick={() => setSelectedCategory(null)}
                        className="bg-eatsure-green text-white px-4 py-2 rounded-md text-xs font-bold flex items-center gap-2 hover:bg-green-600 transition-colors"
                    >
                        Explore Restaurants <FiArrowRight />
                    </button>
                </div>
                <div className="flex gap-6 overflow-x-auto scroller-hidden pb-4">
                    {categories.map((c, i) => (
                        <div
                            key={i}
                            onClick={() => handleCategoryClick(c.name)}
                            className={`flex flex-col items-center gap-3 min-w-[80px] cursor-pointer group transition-all duration-300 ${selectedCategory === c.name ? 'scale-110' : 'hover:-translate-y-1'}`}
                        >
                            <div className={`w-16 h-16 rounded-full overflow-hidden border-2 transition-all p-0.5 ${selectedCategory === c.name ? 'border-primary shadow-[0_0_15px_rgba(226,55,68,0.4)]' : 'border-transparent group-hover:border-primary/50'}`}>
                                <img src={c.icon} className="w-full h-full object-cover rounded-full" alt="" />
                            </div>
                            <span className={`text-[10px] font-bold text-center leading-tight transition-colors ${selectedCategory === c.name ? 'text-primary' : 'text-text-muted group-hover:text-text'}`}>{c.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Restaurant Grid */}
            <div className="max-w-[1400px] mx-auto px-4 py-10">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-black italic tracking-tighter">
                        {selectedCategory ? `${selectedCategory} near you` : 'Results for you'}
                    </h2>
                    <div className="relative">
                        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="bg-surface-soft border border-border rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary w-64 text-text transition-all"
                        />
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="bg-surface-soft rounded-2xl h-80 animate-pulse" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filtered.map(r => (
                            <Link
                                key={r._id}
                                to={`/restaurant/${r._id}`}
                                className="no-underline group"
                            >
                                <div className="bg-card rounded-2xl overflow-hidden relative shadow-lg group-hover:shadow-primary/10 transition-all border border-border">
                                    <div className="h-56 relative overflow-hidden">
                                        <img
                                            src={r.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600'}
                                            alt={r.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                                        {/* Offer Badge Overlay like in photo */}
                                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                                            <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md p-2 rounded-xl border border-white/10">
                                                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center p-1">
                                                    <MdRestaurant className="text-primary text-xl" />
                                                </div>
                                                <div className="flex flex-col leading-none">
                                                    <h3 className="font-bold text-sm text-white">{r.name}</h3>
                                                    <p className="text-[10px] text-white/60">Standalone Pizza</p>
                                                </div>
                                            </div>
                                            <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center border border-white/10">
                                                <MdKeyboardArrowRight className="text-white text-xl" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-4 border-t border-border bg-gradient-to-r from-eatsure-green/10 to-transparent">
                                        <div className="flex items-center gap-2 text-eatsure-green">
                                            <FiPercent className="text-sm" />
                                            <span className="text-[11px] font-bold uppercase tracking-wider">50% off up to ₹500 - use code FIRSTTIME</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            {/* Bottom Sticky Banner Mock */}
            <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pointer-events-none">
                <div className="max-w-xl mx-auto bg-eatsure-green py-2 px-6 rounded-lg shadow-2xl flex items-center justify-between text-white pointer-events-auto">
                    <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full border-2 border-white/30 flex items-center justify-center">
                            <span className="text-[10px] font-bold">1</span>
                        </div>
                        <span className="text-sm font-bold">Add 1 more item to UNLOCK Buy 1 Get 1 FREE offer!</span>
                    </div>
                    <MdKeyboardArrowRight className="text-2xl" />
                </div>
            </div>

            <style jsx>{`
                .scroller-hidden::-webkit-scrollbar {
                    display: none;
                }
                .scroller-hidden {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </div>
    );
}
