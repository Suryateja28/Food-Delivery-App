import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import API from '../../api';
import { Link } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import { MdRestaurant } from 'react-icons/md';
import toast from 'react-hot-toast';

export default function ManageRestaurants() {
    const [restaurants, setRestaurants] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ name: '', image: '', description: '', address: '', isActive: true });

    const [file, setFile] = useState(null);

    useEffect(() => { fetchRestaurants(); }, []);

    const fetchRestaurants = async () => {
        try {
            const res = await API.get('/restaurants');
            setRestaurants(res.data);
        } catch (err) { console.error(err); }
    };

    const resetForm = () => {
        setForm({ name: '', image: '', description: '', address: '', isActive: true });
        setFile(null);
        setEditing(null);
        setShowForm(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append('name', form.name);
            formData.append('description', form.description);
            formData.append('address', form.address);
            formData.append('isActive', form.isActive);
            if (file) {
                formData.append('image', file);
            } else {
                formData.append('image', form.image);
            }

            const config = { headers: { 'Content-Type': 'multipart/form-data' } };

            if (editing) {
                await API.put(`/restaurants/${editing}`, formData, config);
                toast.success('Restaurant updated');
            } else {
                await API.post('/restaurants', formData, config);
                toast.success('Restaurant created');
            }
            fetchRestaurants();
            resetForm();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed');
        }
    };

    const handleEdit = (r) => {
        setForm({ name: r.name, image: r.image || '', description: r.description || '', address: r.address || '', isActive: r.isActive });
        setFile(null);
        setEditing(r._id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this restaurant and all its food items?')) return;
        try {
            await API.delete(`/restaurants/${id}`);
            toast.success('Restaurant deleted');
            fetchRestaurants();
        } catch (err) {
            toast.error('Failed to delete');
        }
    };

    return (
        <AdminLayout>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-text">Manage Restaurants</h1>
                <button
                    onClick={() => { resetForm(); setShowForm(true); }}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-all cursor-pointer text-sm border-none"
                >
                    <FiPlus /> Add Restaurant
                </button>
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-surface/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-card rounded-2xl w-full max-w-lg p-6 shadow-2xl border border-border">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-text">{editing ? 'Edit Restaurant' : 'Add Restaurant'}</h2>
                            <button onClick={resetForm} className="text-text-muted hover:text-text cursor-pointer border-none bg-transparent"><FiX className="text-xl" /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-3">
                            <div>
                                <label className="block text-xs font-semibold text-text-muted mb-1">Restaurant Name</label>
                                <input
                                    type="text" placeholder="Restaurant Name" required
                                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                                    className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary/30"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-text-muted mb-1">Restaurant Image (Upload or URL)</label>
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

                            <div>
                                <label className="block text-xs font-semibold text-text-muted mb-1">Description</label>
                                <textarea
                                    placeholder="Description" rows={2}
                                    value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                                    className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-text-muted mb-1">Address</label>
                                <input
                                    type="text" placeholder="Address"
                                    value={form.address} onChange={e => setForm({ ...form, address: e.target.value })}
                                    className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary/30"
                                />
                            </div>

                            <label className="flex items-center gap-2 cursor-pointer pt-1">
                                <input
                                    type="checkbox"
                                    checked={form.isActive}
                                    onChange={e => setForm({ ...form, isActive: e.target.checked })}
                                    className="accent-primary"
                                />
                                <span className="text-sm text-text font-medium">Active (Visible to users)</span>
                            </label>

                            <button type="submit" className="w-full mt-4 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-all cursor-pointer text-sm border-none shadow-lg shadow-primary/20">
                                {editing ? 'Update Restaurant' : 'Create Restaurant'}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Restaurant List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {restaurants.map(r => (
                    <div key={r._id} className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-border">
                        <div className="h-36 bg-surface-soft overflow-hidden">
                            {r.image ? (
                                <img src={r.image} alt={r.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-transparent">
                                    <MdRestaurant className="text-3xl text-primary/40" />
                                </div>
                            )}
                        </div>
                        <div className="p-4">
                            <div className="flex items-center justify-between mb-1">
                                <h3 className="font-bold text-text">{r.name}</h3>
                                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${r.isActive ? 'bg-green-500/10 text-green-600' : 'bg-red-500/10 text-red-600'}`}>
                                    {r.isActive ? 'Active' : 'Inactive'}
                                </span>
                            </div>
                            <p className="text-text-muted text-xs line-clamp-1 mb-3">{r.description}</p>
                            <div className="flex items-center gap-2">
                                <Link
                                    to={`/admin/restaurants/${r._id}/foods`}
                                    className="flex-1 text-center py-1.5 bg-surface-soft text-text font-semibold rounded-lg text-xs hover:bg-primary hover:text-white transition-all no-underline border border-border"
                                >
                                    Manage Menu
                                </Link>
                                <button onClick={() => handleEdit(r)} className="p-1.5 rounded-lg hover:bg-blue-500/10 text-blue-500 cursor-pointer border-none bg-transparent">
                                    <FiEdit2 className="text-sm" />
                                </button>
                                <button onClick={() => handleDelete(r._id)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-500 cursor-pointer border-none bg-transparent">
                                    <FiTrash2 className="text-sm" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </AdminLayout>
    );
}
