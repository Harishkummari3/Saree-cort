import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PrivateRoute from './routes/PrivateRoute';
import AdminRoute from './routes/AdminRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import SareeDetail from './pages/SareeDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderHistory from './pages/OrderHistory';
import Profile from './pages/Profile';
import Wishlist from './pages/Wishlist';
import AdminDashboard from './pages/AdminDashboard';
import AdminAddSaree from './pages/AdminAddSaree';
import AdminManageProducts from './pages/AdminManageProducts';
import AdminManageOrders from './pages/AdminManageOrders';
import AdminManageUsers from './pages/AdminManageUsers';
import NotFound from './pages/NotFound';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: 1, paddingY: 4 }}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/saree/:id" element={<SareeDetail />} />
          <Route path="/wishlist" element={<PrivateRoute><Wishlist /></PrivateRoute>} />

          {/* User Routes */}
          <Route path="/cart" element={<PrivateRoute><Cart /></PrivateRoute>} />
          <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
          <Route path="/orders" element={<PrivateRoute><OrderHistory /></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/add-saree" element={<AdminRoute><AdminAddSaree /></AdminRoute>} />
          <Route path="/admin/products" element={<AdminRoute><AdminManageProducts /></AdminRoute>} />
          <Route path="/admin/orders" element={<AdminRoute><AdminManageOrders /></AdminRoute>} />
          <Route path="/admin/users" element={<AdminRoute><AdminManageUsers /></AdminRoute>} />

          {/* Not Found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
