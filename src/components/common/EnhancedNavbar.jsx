import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';
import { 
  FiShoppingCart, FiUser, FiLogOut, FiMenu, FiX, FiChevronDown,
  FiSearch, FiHome, FiInfo, FiMail, FiPhone, FiMapPin
} from 'react-icons/fi';

const EnhancedNavbar = () => {
  const { user, isAuthenticated, logout, role } = useAuthStore();
  const { cartItems } = useCartStore();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { name: 'Electronics', subcategories: ['Headphones', 'Cables', 'Webcams', 'Power Banks'] },
    { name: 'Accessories', subcategories: ['Phone Accessories', 'Computer Accessories', 'Smart Devices'] },
    { name: 'Peripherals', subcategories: ['Keyboards', 'Mice', 'Monitors', 'Speakers'] },
    { name: 'Storage', subcategories: ['USB Drives', 'External HDDs', 'Memory Cards'] }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className='bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl sticky top-0 z-50'>
      {/* Top Contact Bar */}
      <div className='bg-gradient-to-r from-teal-600 to-cyan-600 text-white text-sm py-2 px-4'>
        <div className='max-w-7xl mx-auto flex justify-between items-center'>
          <div className='flex space-x-6'>
            <span className='flex items-center space-x-1 hover:text-teal-100 cursor-pointer'>
              <FiPhone size={14} /> <span>+1 (800) 123-4567</span>
            </span>
            <span className='flex items-center space-x-1 hover:text-teal-100 cursor-pointer'>
              <FiMail size={14} /> <span>support@shophub.com</span>
            </span>
            <span className='flex items-center space-x-1 hover:text-teal-100 cursor-pointer'>
              <FiMapPin size={14} /> <span>New York, USA</span>
            </span>
          </div>
          <div className='hidden sm:block text-xs'>Free Shipping on Orders Over $50</div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-20'>
          
          {/* Logo */}
          <Link to='/' className='flex items-center space-x-2'>
            <div className='bg-gradient-to-r from-teal-400 to-cyan-400 text-slate-900 px-3 py-2 rounded-lg font-bold text-xl'>
              SH
            </div>
            <span className='hidden sm:block font-bold text-2xl bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent'>
              ShopHub
            </span>
          </Link>

          {/* Search Bar - Single Unified Search */}
          <div className='hidden lg:block flex-1 max-w-lg mx-8'>
            <form onSubmit={handleSearch} className='relative'>
              <input
                type='text'
                placeholder='Search products...'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className='w-full px-4 py-3 rounded-lg bg-white text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500 placeholder-gray-400'
              />
              <button
                type='submit'
                className='absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 p-2 rounded text-white transition'
              >
                <FiSearch size={20} />
              </button>
            </form>
          </div>

          {/* Desktop Menu */}
          <div className='hidden md:flex items-center space-x-4'>
            <Link to='/' className='px-4 py-2 rounded-lg hover:bg-slate-700 transition flex items-center space-x-1'>
              <FiHome size={18} /> <span>Home</span>
            </Link>

            <Link to='/about' className='px-4 py-2 rounded-lg hover:bg-slate-700 transition flex items-center space-x-1'>
              <FiInfo size={18} /> <span>About</span>
            </Link>
            <Link to='/contact' className='px-4 py-2 rounded-lg hover:bg-slate-700 transition flex items-center space-x-1'>
              <FiMail size={18} /> <span>Contact</span>
            </Link>
          </div>

          {/* Right Icons */}
          <div className='flex items-center space-x-4 ml-4'>
            {/* Cart */}
            <Link to='/cart' className='relative hover:text-teal-400 transition'>
              <FiShoppingCart className='text-2xl' />
              {cartItems.length > 0 && (
                <span className='absolute -top-3 -right-3 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold'>
                  {cartItems.length}
                </span>
              )}
            </Link>

            {/* Auth */}
            {isAuthenticated ? (
              <div className='hidden sm:flex items-center space-x-4'>
                {/* Admin Link */}
                {role === 'admin' && (
                  <Link
                    to='/admin'
                    className='flex items-center space-x-2 bg-red-100 text-red-700 px-3 py-2 rounded font-semibold hover:bg-red-200 transition'
                    title='Admin Panel'
                  >
                    <span>⚙️</span>
                    <span>Admin</span>
                  </Link>
                )}
                
                {/* Vendor Link */}
                {role === 'vendor' && (
                  <Link
                    to='/vendor/dashboard'
                    className='flex items-center space-x-2 bg-orange-100 text-orange-700 px-3 py-2 rounded font-semibold hover:bg-orange-200 transition'
                    title='Vendor Dashboard'
                  >
                    <span>📦</span>
                    <span>Vendor</span>
                  </Link>
                )}
                
                {/* Profile Link */}
                <Link
                  to='/dashboard'
                  className='flex items-center space-x-1 hover:text-teal-400 transition'
                  title={user?.name}
                >
                  <FiUser className='text-2xl' />
                  <span className='hidden lg:inline text-sm font-semibold'>{user?.name}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className='bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition transform hover:scale-105 active:scale-95 font-semibold'
                >
                  <FiLogOut size={18} /> <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link
                to='/login'
                className='bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-4 py-2 rounded-lg transition font-semibold hidden sm:block'
              >
                Login
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              className='md:hidden text-2xl hover:text-teal-400 transition'
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Search Bar */}
        <div className='hidden md:hidden lg:hidden pb-4'>
          <form onSubmit={handleSearch} className='relative'>
            <input
              type='text'
              placeholder='Search products...'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className='w-full px-4 py-2 rounded-lg bg-white text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm placeholder-gray-400'
            />
            <button
              type='submit'
              className='absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 p-2 rounded text-white'
            >
              <FiSearch size={16} />
            </button>
          </form>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className='md:hidden bg-gradient-to-b from-slate-800 to-slate-900 rounded-lg mb-4 overflow-hidden border border-slate-700 shadow-xl'>
            <Link to='/' className='block px-4 py-3 hover:bg-slate-700 border-b border-slate-700 flex items-center space-x-2 transition'>
              <FiHome size={18} /> <span className='font-semibold'>Home</span>
            </Link>
            
            {/* Mobile Categories */}
            <div className='px-4 py-3 border-b border-slate-700'>
              <button
                onClick={() => setCategoryOpen(!categoryOpen)}
                className='w-full text-left flex items-center justify-between hover:text-teal-400 transition font-semibold'
              >
                <span className='flex items-center space-x-2'>
                  <FiMenu size={18} />
                  <span>Categories</span>
                </span>
                <FiChevronDown size={18} className={`transition ${categoryOpen ? 'rotate-180' : ''}`} />
              </button>
              {categoryOpen && (
                <div className='mt-3 space-y-2 pl-6 border-l-2 border-teal-500'>
                  {categories.map((cat, idx) => (
                    <div key={idx}>
                      <Link
                        to={`/products?category=${cat.name.toLowerCase()}`}
                        className='block text-sm font-semibold text-teal-300 hover:text-teal-100 py-2 transition'
                      >
                        {cat.name}
                      </Link>
                      <div className='ml-4 space-y-1'>
                        {cat.subcategories.map((sub, subIdx) => (
                          <Link
                            key={subIdx}
                            to={`/products?category=${cat.name.toLowerCase()}&sub=${sub.toLowerCase()}`}
                            className='block text-xs text-gray-400 hover:text-teal-300 py-1 transition'
                          >
                            • {sub}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <Link to='/about' className='block px-4 py-3 hover:bg-slate-700 border-b border-slate-700 flex items-center space-x-2 transition'>
              <FiInfo size={18} /> <span className='font-semibold'>About</span>
            </Link>
            <Link to='/contact' className='block px-4 py-3 hover:bg-slate-700 border-b border-slate-700 flex items-center space-x-2 transition'>
              <FiMail size={18} /> <span className='font-semibold'>Contact</span>
            </Link>
            {isAuthenticated ? (
              <>
                {/* Admin Link - Mobile */}
                {role === 'admin' && (
                  <Link to='/admin' className='block px-4 py-3 hover:bg-slate-700 border-b border-slate-700 flex items-center space-x-2 bg-red-900 transition'>
                    <span>⚙️</span> <span className='font-semibold'>Admin Panel</span>
                  </Link>
                )}
                
                {/* Vendor Link - Mobile */}
                {role === 'vendor' && (
                  <Link to='/vendor/dashboard' className='block px-4 py-3 hover:bg-slate-700 border-b border-slate-700 flex items-center space-x-2 bg-orange-900 transition'>
                    <span>📦</span> <span className='font-semibold'>Vendor Dashboard</span>
                  </Link>
                )}
                
                <Link to='/dashboard' className='block px-4 py-3 hover:bg-slate-700 border-b border-slate-700 flex items-center space-x-2 transition'>
                  <FiUser size={18} /> <span className='font-semibold'>My Account</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className='w-full text-left px-4 py-3 hover:bg-slate-700 flex items-center space-x-2 text-red-400'
                >
                  <FiLogOut /> <span>Logout</span>
                </button>
              </>
            ) : (
              <Link to='/login' className='block px-4 py-3 bg-teal-600 hover:bg-teal-700 flex items-center space-x-2'>
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default EnhancedNavbar;
