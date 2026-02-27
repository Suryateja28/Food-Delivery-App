import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute';
import Navbar from './components/Navbar';

// User Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import RestaurantMenu from './pages/RestaurantMenu';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageRestaurants from './pages/admin/ManageRestaurants';
import ManageFoods from './pages/admin/ManageFoods';
import ManageOrders from './pages/admin/ManageOrders';

function UserLayout({ children }) {
  return (
    <div className="bg-surface min-h-screen text-text transition-colors duration-300">
      <Navbar />
      {children}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <Toaster position="top-center" toastOptions={{ duration: 3000 }} />
          <Routes>
            {/* User Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<UserLayout><Home /></UserLayout>} />
            <Route path="/restaurant/:id" element={<UserLayout><RestaurantMenu /></UserLayout>} />
            <Route path="/cart" element={
              <ProtectedRoute><UserLayout><Cart /></UserLayout></ProtectedRoute>
            } />
            <Route path="/checkout" element={
              <ProtectedRoute><UserLayout><Checkout /></UserLayout></ProtectedRoute>
            } />
            <Route path="/orders" element={
              <ProtectedRoute><UserLayout><Orders /></UserLayout></ProtectedRoute>
            } />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={
              <AdminRoute><AdminDashboard /></AdminRoute>
            } />
            <Route path="/admin/restaurants" element={
              <AdminRoute><ManageRestaurants /></AdminRoute>
            } />
            <Route path="/admin/restaurants/:id/foods" element={
              <AdminRoute><ManageFoods /></AdminRoute>
            } />
            <Route path="/admin/orders" element={
              <AdminRoute><ManageOrders /></AdminRoute>
            } />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
