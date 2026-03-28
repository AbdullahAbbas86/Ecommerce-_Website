import React from 'react';
import { Link } from 'react-router-dom';
import useWishlistStore from '../store/wishlistStore';
import { useCartStore } from '../store/cartStore';
import { FiTrash2, FiShoppingCart, FiArrowLeft } from 'react-icons/fi';
import { formatPrice } from '../utils/helpers';

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlistStore();
  const { addToCart } = useCartStore();

  const handleMoveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  const handleRemove = (productId) => {
    removeFromWishlist(productId);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 py-12'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center py-16'>
            <div className='text-6xl mb-4'>💔</div>
            <h1 className='text-4xl font-bold text-slate-900 mb-4'>Your Wishlist is Empty</h1>
            <p className='text-gray-600 mb-8'>Start adding items you love to your wishlist</p>
            <Link
              to='/products'
              className='inline-block bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-8 py-3 rounded-lg font-bold transition'
            >
              <FiArrowLeft className='inline mr-2' /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 py-12'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='mb-8 flex justify-between items-center'>
          <h1 className='text-4xl font-bold text-slate-900'>My Wishlist ({wishlistItems.length})</h1>
          {wishlistItems.length > 0 && (
            <button
              onClick={clearWishlist}
              className='bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition'
            >
              Clear All
            </button>
          )}
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {wishlistItems.map((item) => (
            <div
              key={item.id}
              className='bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition'
            >
              {/* Product Image */}
              <div className='relative h-48 bg-gradient-to-br from-slate-100 to-gray-200 overflow-hidden'>
                <img
                  src={item.image}
                  alt={item.name}
                  className='w-full h-full object-cover group-hover:scale-110 transition'
                />
                <button
                  onClick={() => handleRemove(item.id)}
                  className='absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition'
                >
                  <FiTrash2 size={20} />
                </button>
              </div>

              {/* Product Info */}
              <div className='p-5'>
                <Link
                  to={`/products/${item.id}`}
                  className='block text-lg font-bold text-slate-900 hover:text-teal-600 transition mb-2'
                >
                  {item.name}
                </Link>

                <p className='text-gray-600 text-sm mb-4'>{item.description?.substring(0, 80)}</p>

                {/* Price */}
                <div className='flex justify-between items-center mb-4'>
                  <span className='text-2xl font-bold text-teal-600'>
                    {formatPrice(item.price)}
                  </span>
                  {item.stock > 0 ? (
                    <span className='text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full'>
                      In Stock
                    </span>
                  ) : (
                    <span className='text-xs bg-red-100 text-red-800 px-3 py-1 rounded-full'>
                      Out of Stock
                    </span>
                  )}
                </div>

                {/* Actions */}
                <button
                  onClick={() => handleMoveToCart(item)}
                  disabled={item.stock === 0}
                  className='w-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed text-white py-2 rounded-lg font-semibold flex items-center justify-center space-x-2 transition'
                >
                  <FiShoppingCart size={18} /> <span>Move to Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
