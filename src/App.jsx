import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EnhancedNavbar from './components/common/EnhancedNavbar';
import CategoryMenu from './components/common/CategoryMenu';
import Footer from './components/common/Footer';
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

const App = () => {
  return (
    <Router>
      <EnhancedNavbar />
      <CategoryMenu />
      <main className='min-h-screen'>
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
          <Route path='/vendor/dashboard' element={<VendorDashboard />} />
          
          {/* Admin Routes */}
          <Route path='/admin' element={<AdminDashboard />} />
          <Route path='/admin/products' element={<ManageProducts />} />
          <Route path='/admin/orders' element={<ManageOrders />} />
          <Route path='/admin/vendors' element={<ManageVendors />} />
          <Route path='/admin/users' element={<ManageUsers />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
};

export default App;