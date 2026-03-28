import React from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';
import { FiShoppingCart, FiUser, FiLogOut, FiMenu } from 'react-icons/fi';

const Navbar = () => {
  const { user, isAuthenticated, logout, role } = useAuthStore();
  const { cartItems } = useCartStore();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <nav className='bg-white shadow-md sticky top-0 z-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          
          {/* Logo */}
          <Link to='/' className='text-2xl font-bold text-blue-600'>
            ShopHub
          </Link>

          {/* Desktop Menu */}
          <div className='hidden md:flex space-x-8'>
            <Link to='/products' className='text-gray-700 hover:text-blue-600'>
              Products
            </Link>
            {role === 'admin' && (
              <Link to='/admin' className='text-gray-700 hover:text-blue-600'>
                Admin Panel
              </Link>
            )}
          </div>

          {/* Right Icons */}
          <div className='flex items-center space-x-6'>
            {/* Cart */}
            <Link to='/cart' className='relative'>
              <FiShoppingCart className='text-2xl text-gray-700' />
              {cartItems.length > 0 && (
                <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'>
                  {cartItems.length}
                </span>
              )}
            </Link>

            {/* Auth */}
            {isAuthenticated ? (
              <div className='flex items-center space-x-4'>
                <span className='text-gray-700'>{user?.name}</span>
                <Link to='/dashboard' className='text-gray-700 hover:text-blue-600'>
                  <FiUser className='text-2xl' />
                </Link>
                <button
                  onClick={logout}
                  className='text-gray-700 hover:text-red-600'
                >
                  <FiLogOut className='text-2xl' />
                </button>
              </div>
            ) : (
              <Link
                to='/login'
                className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700'
              >
                Login
              </Link>
            )}

            {/* Mobile Menu */}
            <button
              className='md:hidden'
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <FiMenu className='text-2xl' />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className='md:hidden pb-4 space-y-2'>
            <Link
              to='/products'
              className='block text-gray-700 hover:text-blue-600 py-2'
            >
              Products
            </Link>
            {role === 'admin' && (
              <Link
                to='/admin'
                className='block text-gray-700 hover:text-blue-600 py-2'
              >
                Admin Panel
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;