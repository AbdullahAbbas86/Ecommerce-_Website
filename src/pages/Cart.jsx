import React from 'react';
import { useCartStore } from '../store/cartStore';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cartItems, totalPrice, removeFromCart, calculateTotal } = useCartStore();

  React.useEffect(() => {
    calculateTotal();
  }, [cartItems, calculateTotal]);

  if (cartItems.length === 0) {
    return (
      <div className='max-w-7xl mx-auto px-4 py-16 text-center'>
        <h1 className='text-3xl font-bold mb-4'>Your Cart is Empty</h1>
        <Link to='/products' className='text-blue-600 hover:underline'>
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className='max-w-7xl mx-auto px-4 py-16'>
      <h1 className='text-3xl font-bold mb-8'>Shopping Cart</h1>
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
        <div className='lg:col-span-2'>
          {cartItems.map((item) => (
            <div key={item.id} className='flex items-center justify-between bg-white p-4 rounded-lg shadow-md mb-4'>
              <div>
                <h3 className='font-bold'>{item.name}</h3>
                <p className='text-gray-600'>${item.price}</p>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className='text-red-600 hover:text-red-800'
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        <div className='bg-white rounded-lg shadow-md p-6 h-fit'>
          <h3 className='font-bold text-lg mb-4'>Order Summary</h3>
          <div className='flex justify-between mb-4'>
            <span>Subtotal:</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <Link
            to='/checkout'
            className='w-full bg-blue-600 text-white py-2 rounded text-center block hover:bg-blue-700'
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;