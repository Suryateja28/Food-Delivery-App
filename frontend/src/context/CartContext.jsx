import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import API from '../api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState({ items: [], totalAmount: 0 });
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();

    const fetchCart = useCallback(async () => {
        if (!user) { setCart({ items: [], totalAmount: 0 }); return; }
        try {
            setLoading(true);
            const res = await API.get('/cart');
            setCart(res.data);
        } catch (err) {
            console.error('Fetch cart error:', err);
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => { fetchCart(); }, [fetchCart]);

    const addToCart = async (foodId, quantity = 1) => {
        try {
            const res = await API.post('/cart/add', { foodId, quantity });
            setCart(res.data);
        } catch (err) {
            console.error('Add to cart error:', err);
            throw err;
        }
    };

    const removeFromCart = async (foodId) => {
        try {
            const res = await API.delete(`/cart/remove/${foodId}`);
            setCart(res.data);
        } catch (err) {
            console.error('Remove from cart error:', err);
        }
    };

    const updateQuantity = async (foodId, quantity) => {
        try {
            const res = await API.put('/cart/update', { foodId, quantity });
            setCart(res.data);
        } catch (err) {
            console.error('Update quantity error:', err);
        }
    };

    const clearCart = () => {
        setCart({ items: [], totalAmount: 0 });
    };

    const cartCount = cart.items ? cart.items.reduce((sum, item) => sum + item.quantity, 0) : 0;

    return (
        <CartContext.Provider value={{ cart, cartCount, loading, addToCart, removeFromCart, updateQuantity, clearCart, fetchCart }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}
