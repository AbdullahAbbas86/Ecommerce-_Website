import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EnhancedNavbar from './components/common/EnhancedNavbar';
import CategoryMenu from './components/common/CategoryMenu';
import Footer from './components/common/Footer';
import ProtectedRoute from './components/common/ProtectedRoute';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import EnhancedCart from './pages/EnhancedCart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Wishlist from './pages/Wishlist';
import UserProfile from './pages/UserProfile';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageProducts from './pages/admin/ManageProducts';
import ManageOrders from './pages/admin/ManageOrders';
import ManageVendors from './pages/admin/ManageVendors';
import ManageUsers from './pages/admin/ManageUsers';
import VendorDashboard from './pages/vendor/VendorDashboard';
import AddProduct from './pages/vendor/AddProduct';

const App = () => {
  return (
    <Router>
      <EnhancedNavbar />
      <CategoryMenu />
      <main className='min-h-screen pt-4'>
        <Routes>
          {/* Public Routes */}
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/products' element={<Products />} />
          <Route path='/products/:id' element={<ProductDetail />} />
          <Route path='/cart' element={<EnhancedCart />} />
          <Route path='/checkout' element={<Checkout />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          
          {/* User Routes */}
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/profile' element={<UserProfile />} />
          <Route path='/wishlist' element={<Wishlist />} />
          
          {/* Vendor Routes */}
          <Route path='/vendor/dashboard' element={
            <ProtectedRoute requiredRole='vendor'>
              <VendorDashboard />
            </ProtectedRoute>
          } />
          <Route path='/vendor/products/add' element={
            <ProtectedRoute requiredRole='vendor'>
              <AddProduct />
            </ProtectedRoute>
          } />
          
          {/* Admin Routes */}
          <Route path='/admin' element={
            <ProtectedRoute requiredRole='admin'>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path='/admin/products' element={
            <ProtectedRoute requiredRole='admin'>
              <ManageProducts />
            </ProtectedRoute>
          } />
          <Route path='/admin/orders' element={
            <ProtectedRoute requiredRole='admin'>
              <ManageOrders />
            </ProtectedRoute>
          } />
          <Route path='/admin/vendors' element={
            <ProtectedRoute requiredRole='admin'>
              <ManageVendors />
            </ProtectedRoute>
          } />
          <Route path='/admin/users' element={
            <ProtectedRoute requiredRole='admin'>
              <ManageUsers />
            </ProtectedRoute>
          } />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
};

export default App;