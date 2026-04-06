import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { FiTrash2, FiMinus, FiPlus, FiArrowLeft, FiShoppingCart } from 'react-icons/fi';

const EnhancedCart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, calculateTotal } = useCartStore();
  const { isAuthenticated, role } = useAuthStore();
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const subtotal = calculateTotal();
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = ((subtotal - discount) * 0.1).toFixed(2);
  const total = (parseFloat(subtotal) - discount + shipping + parseFloat(tax)).toFixed(2);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    // Demo coupon codes
    const coupons = {
      'SAVE10': 0.1 * subtotal,
      'SAVE20': 0.2 * subtotal,
      'FREESHIP': shipping
    };
    setDiscount(coupons[couponCode.toUpperCase()] || 0);
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/checkout' } });
      return;
    }
    if (role === 'admin') {
      alert('Admins cannot checkout or make purchases.');
      return;
    }
    if (role === 'vendor') {
      alert('Vendors cannot checkout or make purchases.');
      return;
    }
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className='min-h-[600px] flex items-center justify-center bg-gradient-to-br from-slate-50 to-gray-100'>
        <div className='text-center max-w-md'>
          <div className='bg-gray-200 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6'>
            <FiShoppingCart className='text-4xl text-gray-400' />
          </div>
          <h2 className='text-2xl font-bold text-slate-900 mb-3'>Your Cart is Empty</h2>
          <p className='text-gray-600 mb-8'>Add some products to get started with your shopping journey.</p>
          <Link
            to='/products'
            className='inline-block bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-8 py-3 rounded-lg font-bold transition'
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 py-12'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Header */}
        <div className='mb-8 flex items-center space-x-4'>
          <Link
            to='/products'
            className='flex items-center space-x-2 text-teal-600 hover:text-teal-700 font-semibold'
          >
            <FiArrowLeft /> Back to Shopping
          </Link>
        </div>

        <h1 className='text-4xl font-bold text-slate-900 mb-8'>Shopping Cart</h1>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
          {/* Cart Items */}
          <div className='lg:col-span-2'>
            <div className='bg-white rounded-xl shadow-lg overflow-hidden'>
              {/* Cart Items List */}
              <div className='divide-y divide-gray-200'>
                {cartItems.map((item) => (
                  <div key={item.id} className='p-6 hover:bg-gray-50 transition'>
                    <div className='grid grid-cols-1 sm:grid-cols-4 gap-6 items-center'>
                      {/* Product Image */}
                      <Link to={`/products/${item.id}`} className='sm:col-span-1'>
                        <img
                          src={item.image}
                          alt={item.name}
                          className='w-full h-32 object-cover rounded-lg hover:opacity-75 transition'
                        />
                      </Link>

                      {/* Product Details */}
                      <div className='sm:col-span-1'>
                        <Link
                          to={`/products/${item.id}`}
                          className='font-bold text-slate-900 hover:text-teal-600 transition line-clamp-2'
                        >
                          {item.name}
                        </Link>
                        <p className='text-gray-600 text-sm mt-2'>
                          Price: ${item.price.toFixed(2)}
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className='sm:col-span-1 flex items-center justify-center'>
                        <div className='flex items-center border border-gray-300 rounded-lg bg-white'>
                          <button
                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className='p-2 hover:bg-gray-100 transition text-gray-600'
                            title='Decrease quantity'
                          >
                            <FiMinus size={18} />
                          </button>
                          <input
                            type='number'
                            min='1'
                            max='99'
                            value={item.quantity}
                            onChange={(e) => {
                              const val = Math.max(1, parseInt(e.target.value) || 1);
                              updateQuantity(item.id, val);
                            }}
                            className='w-16 text-center border-l border-r border-gray-300 py-2 focus:outline-none font-bold'
                          />
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className='p-2 hover:bg-gray-100 transition text-gray-600'
                            title='Increase quantity'
                          >
                            <FiPlus size={18} />
                          </button>
                        </div>
                      </div>

                      {/* Total Price & Remove */}
                      <div className='sm:col-span-1 flex items-center justify-between'>
                        <div className='text-right'>
                          <div className='text-2xl font-bold text-transparent bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text'>
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                          <p className='text-xs text-gray-500 mt-1'>
                            {item.quantity} × ${item.price.toFixed(2)}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className='ml-4 p-2 text-red-500 hover:bg-red-50 rounded-lg transition'
                          title='Remove item'
                        >
                          <FiTrash2 size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Clear Cart Button */}
              <div className='bg-gray-50 p-6 border-t border-gray-200 flex justify-between items-center'>
                <button
                  onClick={clearCart}
                  className='text-red-500 hover:text-red-700 font-semibold text-sm'
                >
                  Clear Cart
                </button>
                <span className='text-gray-600 text-sm'>
                  {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in cart
                </span>
              </div>
            </div>

            {/* Coupon Section */}
            <div className='mt-8 bg-white rounded-xl shadow-lg p-6'>
              <h3 className='text-xl font-bold text-slate-900 mb-4'>Have a Coupon Code?</h3>
              <form onSubmit={handleApplyCoupon} className='flex space-x-2'>
                <input
                  type='text'
                  placeholder='Enter coupon code (SAVE10, SAVE20, FREESHIP)'
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className='flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500'
                />
                <button
                  type='submit'
                  className='bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-6 py-3 rounded-lg font-bold transition'
                >
                  Apply
                </button>
              </form>
              {discount > 0 && (
                <p className='text-green-600 font-semibold mt-3'>
                  ✓ Coupon applied! Saving ${discount.toFixed(2)}
                </p>
              )}
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className='lg:col-span-1'>
            <div className='bg-white rounded-xl shadow-lg p-6 sticky top-24 h-fit'>
              <h3 className='text-2xl font-bold text-slate-900 mb-6'>Order Summary</h3>

              {/* Summary Items */}
              <div className='space-y-4 pb-6 border-b border-gray-200'>
                <div className='flex justify-between text-gray-700'>
                  <span>Subtotal</span>
                  <span className='font-semibold'>${subtotal}</span>
                </div>

                {discount > 0 && (
                  <div className='flex justify-between text-green-600'>
                    <span>Discount</span>
                    <span className='font-semibold'>-${discount.toFixed(2)}</span>
                  </div>
                )}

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

                {shipping > 0 && (
                  <p className='text-xs text-gray-500'>
                    Free shipping on orders over $50
                  </p>
                )}

                <div className='flex justify-between text-gray-700'>
                  <span>Tax (10%)</span>
                  <span className='font-semibold'>${tax}</span>
                </div>
              </div>

              {/* Total */}
              <div className='flex justify-between items-center mb-6 pt-4'>
                <span className='text-lg font-bold text-slate-900'>Total</span>
                <span className='text-3xl font-bold text-transparent bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text'>
                  ${total}
                </span>
              </div>

              {/* Checkout Button */}
              {(role === 'admin' || role === 'vendor') ? (
                <div className={`w-full text-white py-4 rounded-lg font-bold text-lg text-center ${
                  role === 'admin' 
                    ? 'bg-red-500' 
                    : 'bg-orange-500'
                }`}>
                  {role === 'admin' ? 'Admins cannot purchase' : 'Vendors cannot purchase'}
                </div>
              ) : (
                <button
                  onClick={handleCheckout}
                  className='w-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white py-4 rounded-lg font-bold text-lg transition transform hover:scale-105 mb-3'
                >
                  Proceed to Checkout
                </button>
              )}

              {!isAuthenticated && (
                <p className='text-xs text-center text-gray-600'>
                  You'll need to login before checkout
                </p>
              )}

              <button
                onClick={() => navigate('/products')}
                className='w-full border-2 border-teal-500 text-teal-600 hover:bg-teal-50 py-3 rounded-lg font-bold transition'
              >
                Continue Shopping
              </button>

              {/* Trust Badges */}
              <div className='mt-6 pt-6 border-t border-gray-200 space-y-3'>
                <p className='text-sm text-gray-600'>✓ Secure checkout</p>
                <p className='text-sm text-gray-600'>✓ 30-day returns</p>
                <p className='text-sm text-gray-600'>✓ 100% authentic</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedCart;
