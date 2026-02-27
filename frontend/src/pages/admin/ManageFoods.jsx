import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import API from '../../api';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiArrowLeft } from 'react-icons/fi';
import { MdRestaurant } from 'react-icons/md';
import toast from 'react-hot-toast';

export default function ManageFoods() {
    const { id } = useParams();
    const [restaurant, setRestaurant] = useState(null);
    const [foods, setFoods] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ name: '', image: '', price: '', category: '', isAvailable: true });

    const [file, setFile] = useState(null);

    useEffect(() => { fetchData(); }, [id]);

    const fetchData = async () => {
        try {
            const [restRes, foodRes] = await Promise.all([
                API.get(`/restaurants/${id}`),
                API.get(`/foods/${id}`)
            ]);
            setRestaurant(restRes.data);
            setFoods(foodRes.data);
        } catch (err) { console.error(err); }
    };

    const resetForm = () => {
        setForm({ name: '', image: '', price: '', category: '', isAvailable: true });
        setFile(null);
        setEditing(null);
        setShowForm(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append('name', form.name);
            formData.append('price', Number(form.price));
            formData.append('category', form.category);
            formData.append('isAvailable', form.isAvailable);

            if (file) {
                formData.append('image', file);
            } else {
                formData.append('image', form.image);
            }

            const config = { headers: { 'Content-Type': 'multipart/form-data' } };

            if (editing) {
                await API.put(`/foods/${editing}`, formData, config);
                toast.success('Food item updated');
            } else {
                await API.post(`/foods/${id}`, formData, config);
                toast.success('Food item created');
            }
            fetchData();
            resetForm();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed');
        }
    };

    const handleEdit = (f) => {
        setForm({ name: f.name, image: f.image || '', price: f.price, category: f.category || '', isAvailable: f.isAvailable });
        setFile(null);
        setEditing(f._id);
        setShowForm(true);
    };

    const handleDelete = async (foodId) => {
        if (!window.confirm('Delete this food item?')) return;
        try {
            await API.delete(`/foods/${foodId}`);
            toast.success('Food item deleted');
            fetchData();
        } catch (err) {
            toast.error('Failed to delete');
        }
    };

    return (
        <AdminLayout>
            <div className="mb-4">
                <Link to="/admin/restaurants" className="inline-flex items-center gap-1 text-text-muted hover:text-primary text-sm no-underline transition-colors">
                    <FiArrowLeft /> Back to Restaurants
                </Link>
            </div>

            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-text">Manage Menu</h1>
                    {restaurant && <p className="text-text-muted text-sm">{restaurant.name}</p>}
                </div>
                <button
                    onClick={() => { resetForm(); setShowForm(true); }}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-all cursor-pointer text-sm border-none"
                >
                    <FiPlus /> Add Food Item
                </button>
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-surface/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-card rounded-2xl w-full max-w-lg p-6 shadow-2xl border border-border">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-text">{editing ? 'Edit Food Item' : 'Add Food Item'}</h2>
                            <button onClick={resetForm} className="text-text-muted hover:text-text cursor-pointer border-none bg-transparent"><FiX className="text-xl" /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-3">
                            <div>
                                <label className="block text-xs font-semibold text-text-muted mb-1">Food Name</label>
                                <input
                                    type="text" placeholder="Food Name" required
                                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                                    className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary/30"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-text-muted mb-1">Food Image (Upload or URL)</label>
                                <div className="space-y-2">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={e => setFile(e.target.files[0])}
                                        className="w-full text-xs text-text-muted file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 pointer-events-auto"
                                    />
                                    <input
                                        type="text" placeholder="Or paste Image URL"
                                        value={form.image} onChange={e => setForm({ ...form, image: e.target.value })}
                                        className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary/30"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-text-muted mb-1">Price (₹)</label>
                                    <input
                                        type="number" placeholder="Price" required min="0" step="1"
                                        value={form.price} onChange={e => setForm({ ...form, price: e.target.value })}
                                        className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary/30"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-text-muted mb-1">Category</label>
                                    <input
                                        type="text" placeholder="Category"
                                        value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                                        className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary/30"
                                    />
                                </div>
                            </div>

                            <label className="flex items-center gap-2 cursor-pointer pt-1">
                                <input
                                    type="checkbox"
                                    checked={form.isAvailable}
                                    onChange={e => setForm({ ...form, isAvailable: e.target.checked })}
                                    className="accent-primary"
                                />
                                <span className="text-sm text-text font-medium">Available (Visible in menu)</span>
                            </label>

                            <button type="submit" className="w-full mt-4 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-all cursor-pointer text-sm border-none shadow-lg shadow-primary/20">
                                {editing ? 'Update Food Item' : 'Create Food Item'}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Food Items Grid */}
            {foods.length === 0 ? (
                <div className="text-center py-16">
                    <MdRestaurant className="text-text-muted opacity-30 text-5xl mx-auto mb-3" />
                    <p className="text-text-muted">No food items yet. Add your first item!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {foods.map(f => (
                        <div key={f._id} className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-border">
                            <div className="h-32 bg-surface-soft overflow-hidden">
                                {f.image ? (
                                    <img src={f.image} alt={f.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-transparent">
                                        <MdRestaurant className="text-2xl text-primary/40" />
                                    </div>
                                )}
                            </div>
                            <div className="p-3">
                                <div className="flex items-center justify-between mb-1">
                                    <h3 className="font-semibold text-text text-sm">{f.name}</h3>
                                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${f.isAvailable ? 'bg-green-500/10 text-green-600' : 'bg-red-500/10 text-red-600'}`}>
                                        {f.isAvailable ? 'Available' : 'Unavailable'}
                                    </span>
                                </div>
                                <p className="text-primary font-bold mb-1">₹{f.price}</p>
                                {f.category && <p className="text-text-muted text-xs mb-2">{f.category}</p>}
                                <div className="flex items-center gap-2">
                                    <button onClick={() => handleEdit(f)} className="flex-1 py-1 bg-blue-500/10 text-blue-500 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all cursor-pointer border-none flex items-center justify-center gap-1">
                                        <FiEdit2 className="text-xs" /> Edit
                                    </button>
                                    <button onClick={() => handleDelete(f._id)} className="flex-1 py-1 bg-red-500/10 text-red-500 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all cursor-pointer border-none flex items-center justify-center gap-1">
                                        <FiTrash2 className="text-xs" /> Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
