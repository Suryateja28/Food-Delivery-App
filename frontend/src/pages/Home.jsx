import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import { FiSearch, FiMapPin } from 'react-icons/fi';
import { MdRestaurant } from 'react-icons/md';

export default function Home() {
    const [restaurants, setRestaurants] = useState([]);
    const [search, setSearch] = useState('');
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

    const filtered = restaurants.filter(r =>
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        (r.description || '').toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-surface-dark">
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-primary via-primary-dark to-secondary text-white py-16 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-3 tracking-tight">
                        Discover the best food & drinks
                    </h1>
                    <p className="text-white/70 text-lg mb-8">Order from your favorite restaurants with fast delivery</p>
                    <div className="max-w-xl mx-auto relative">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-lg" />
                        <input
                            type="text"
                            placeholder="Search for restaurants..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="w-full pl-12 pr-4 py-3.5 rounded-xl border-none text-text text-sm focus:outline-none focus:ring-2 focus:ring-accent shadow-lg"
                        />
                    </div>
                </div>
            </div>

            {/* Restaurant Grid */}
            <div className="max-w-7xl mx-auto px-4 py-10">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-text">
                        {search ? `Results for "${search}"` : 'Popular Restaurants'}
                    </h2>
                    <span className="text-text-muted text-sm">{filtered.length} restaurants</span>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="bg-white rounded-xl h-72 animate-pulse shadow-sm" />
                        ))}
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="text-center py-20">
                        <MdRestaurant className="text-text-muted text-6xl mx-auto mb-4" />
                        <p className="text-text-muted text-lg">No restaurants found</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filtered.map(r => (
                            <Link
                                key={r._id}
                                to={`/restaurant/${r._id}`}
                                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 no-underline transform hover:-translate-y-1"
                            >
                                <div className="h-48 overflow-hidden bg-surface-dark">
                                    {r.image ? (
                                        <img
                                            src={r.image}
                                            alt={r.name}
                                            onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600'; }}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                                            <MdRestaurant className="text-4xl text-primary/40" />
                                        </div>
                                    )}
                                </div>
                                <div className="p-4">
                                    <h3 className="font-bold text-text text-lg mb-1 group-hover:text-primary transition-colors">{r.name}</h3>
                                    <p className="text-text-muted text-sm line-clamp-2 mb-2">{r.description || 'Delicious food awaits!'}</p>
                                    {r.address && (
                                        <div className="flex items-center gap-1 text-text-light text-xs">
                                            <FiMapPin className="text-primary" />
                                            <span className="truncate">{r.address}</span>
                                        </div>
                                    )}
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
