import React, { useState, useEffect } from 'react';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import { FiLock, FiArrowLeft } from 'react-icons/fi';

const Checkout = () => {
  const { cartItems, calculateTotal, clearCart } = useCartStore();
  const { isAuthenticated, user, role } = useAuthStore();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ')[1] || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/checkout' } });
    } else if (role === 'admin') {
      navigate('/', { replace: true });
      alert('Admins cannot checkout or make purchases.');
    } else if (role === 'vendor') {
      navigate('/', { replace: true });
      alert('Vendors cannot checkout or make purchases.');
    }
  }, [isAuthenticated, role, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email || !formData.address || !formData.cardNumber) {
      alert('Please fill in all required fields');
      return;
    }
    
    setSubmitted(true);
    setTimeout(() => {
      clearCart();
      navigate('/dashboard');
    }, 2000);
  };

  if (cartItems.length === 0) {
    return (
      <div className='min-h-[600px] flex items-center justify-center bg-gradient-to-br from-slate-50 to-gray-100'>
        <div className='text-center max-w-md'>
          <div className='text-6xl mb-4'>🛒</div>
          <h1 className='text-3xl font-bold text-slate-900 mb-3'>Cart is Empty</h1>
          <p className='text-gray-600 mb-8'>Add items to your cart before proceeding to checkout.</p>
          <button
            onClick={() => navigate('/products')}
            className='inline-block bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-8 py-3 rounded-lg font-bold'
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  const subtotal = parseFloat(calculateTotal());
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = parseFloat((subtotal * 0.1).toFixed(2));
  const total = (subtotal + shipping + tax).toFixed(2);

  if (submitted) {
    return (
      <div className='min-h-[600px] flex items-center justify-center bg-gradient-to-br from-slate-50 to-gray-100'>
        <div className='text-center max-w-md'>
          <div className='inline-block bg-green-100 p-6 rounded-full mb-6'>
            <span className='text-6xl'>✓</span>
          </div>
          <h1 className='text-3xl font-bold text-green-600 mb-3'>Order Placed Successfully!</h1>
          <p className='text-gray-600 mb-2'>Thank you for your purchase.</p>
          <p className='text-gray-600 mb-8'>Order confirmation has been sent to your email.</p>
          <p className='text-gray-600 mb-8'>Redirecting to your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 py-12'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Header */}
        <div className='mb-8 flex items-center space-x-4'>
          <button
            onClick={() => navigate('/cart')}
            className='flex items-center space-x-2 text-teal-600 hover:text-teal-700 font-semibold'
          >
            <FiArrowLeft /> Back to Cart
          </button>
        </div>

        <h1 className='text-4xl font-bold text-slate-900 mb-8'>Checkout</h1>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
          {/* Checkout Form */}
          <div className='lg:col-span-2'>
            <form onSubmit={handleSubmit} className='bg-white rounded-xl shadow-lg overflow-hidden'>
              {/* Shipping Info */}
              <div className='p-8 border-b border-gray-200'>
                <h2 className='text-2xl font-bold text-slate-900 mb-6'>Shipping Information</h2>
                <div className='grid grid-cols-2 gap-4'>
                  <input
                    type='text'
                    name='firstName'
                    placeholder='First Name *'
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className='border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-teal-500 transition'
                    required
                  />
                  <input
                    type='text'
                    name='lastName'
                    placeholder='Last Name *'
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className='border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-teal-500 transition'
                    required
                  />
                  <input
                    type='email'
                    name='email'
                    placeholder='Email *'
                    value={formData.email}
                    onChange={handleInputChange}
                    className='col-span-2 border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-teal-500 transition'
                    required
                  />
                  <input
                    type='tel'
                    name='phone'
                    placeholder='Phone Number *'
                    value={formData.phone}
                    onChange={handleInputChange}
                    className='col-span-2 border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-teal-500 transition'
                    required
                  />
                  <input
                    type='text'
                    name='address'
                    placeholder='Street Address *'
                    value={formData.address}
                    onChange={handleInputChange}
                    className='col-span-2 border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-teal-500 transition'
                    required
                  />
                  <input
                    type='text'
                    name='city'
                    placeholder='City *'
                    value={formData.city}
                    onChange={handleInputChange}
                    className='border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-teal-500 transition'
                    required
                  />
                  <input
                    type='text'
                    name='state'
                    placeholder='State/Province *'
                    value={formData.state}
                    onChange={handleInputChange}
                    className='border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-teal-500 transition'
                    required
                  />
                  <input
                    type='text'
                    name='zipCode'
                    placeholder='ZIP Code *'
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    className='col-span-2 border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-teal-500 transition'
                    required
                  />
                </div>
              </div>

              {/* Payment Info */}
              <div className='p-8 border-b border-gray-200'>
                <h2 className='text-2xl font-bold text-slate-900 mb-6'>Payment Information</h2>
                <div className='space-y-4'>
                  <div className='bg-blue-50 border-2 border-blue-200 p-4 rounded-lg flex items-center space-x-2 mb-6'>
                    <FiLock className='text-blue-600' />
                    <span className='text-blue-600 font-semibold'>Secure SSL Encrypted Checkout</span>
                  </div>
                  
                  <input
                    type='text'
                    name='cardNumber'
                    placeholder='Card Number (XXXX XXXX XXXX XXXX) *'
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    className='w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-teal-500 transition font-mono'
                    maxLength='19'
                    required
                  />
                  <div className='grid grid-cols-2 gap-4'>
                    <input
                      type='text'
                      name='expiry'
                      placeholder='MM/YY *'
                      value={formData.expiry}
                      onChange={handleInputChange}
                      className='border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-teal-500 transition'
                      maxLength='5'
                      required
                    />
                    <input
                      type='text'
                      name='cvv'
                      placeholder='CVV *'
                      value={formData.cvv}
                      onChange={handleInputChange}
                      className='border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-teal-500 transition'
                      maxLength='4'
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Terms */}
              <div className='p-8 bg-gray-50'>
                <label className='flex items-start space-x-3'>
                  <input
                    type='checkbox'
                    defaultChecked
                    className='w-5 h-5 text-teal-600 rounded cursor-pointer mt-1'
                  />
                  <span className='text-gray-700'>
                    I agree to the <a href='#' className='text-teal-600 hover:text-teal-700 font-semibold'>Terms & Conditions</a> and <a href='#' className='text-teal-600 hover:text-teal-700 font-semibold'>Privacy Policy</a>
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <div className='p-8 bg-white border-t border-gray-200'>
                <button
                  type='submit'
                  className='w-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white py-4 rounded-lg font-bold text-lg transition transform hover:scale-105 active:scale-95'
                >
                  Place Order (${total})
                </button>
              </div>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className='lg:col-span-1'>
            <div className='bg-white rounded-xl shadow-lg p-8 h-fit sticky top-24'>
              <h2 className='text-2xl font-bold text-slate-900 mb-6'>Order Summary</h2>

              {/* Items */}
              <div className='space-y-4 mb-6 max-h-64 overflow-y-auto border-b border-gray-200 pb-6'>
                {cartItems.map((item) => (
                  <div key={item.id} className='flex justify-between items-start'>
                    <div className='flex-1'>
                      <p className='font-semibold text-slate-900 line-clamp-2'>{item.name}</p>
                      <p className='text-gray-600 text-sm'>Qty: {item.quantity || 1}</p>
                    </div>
                    <p className='font-semibold text-slate-900 text-right ml-4'>
                      ${(item.price * (item.quantity || 1)).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className='space-y-3'>
                <div className='flex justify-between text-gray-700'>
                  <span>Subtotal</span>
                  <span className='font-semibold'>${subtotal.toFixed(2)}</span>
                </div>
                <div className='flex justify-between text-gray-700'>
                  <span>Shipping</span>
                  <span className='font-semibold'>
                    {shipping === 0 ? (
                      <span className='text-green-600'>FREE</span>
                    ) : (
                      `$${shipping.toFixed(2)}`
                    )}
                  </span>
                </div>
                <div className='flex justify-between text-gray-700'>
                  <span>Tax (10%)</span>
                  <span className='font-semibold'>${tax.toFixed(2)}</span>
                </div>
                <div className='border-t border-gray-200 pt-3 flex justify-between items-center'>
                  <span className='font-bold text-lg text-slate-900'>Total</span>
                  <span className='text-3xl font-bold text-transparent bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text'>
                    ${total}
                  </span>
                </div>
              </div>

              {/* Trust Badges */}
              <div className='mt-8 pt-8 border-t border-gray-200 space-y-3'>
                <p className='text-sm text-gray-600'>✓ 100% Secure Checkout</p>
                <p className='text-sm text-gray-600'>✓ 30-Day Returns</p>
                <p className='text-sm text-gray-600'>✓ Free Shipping Over $50</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
