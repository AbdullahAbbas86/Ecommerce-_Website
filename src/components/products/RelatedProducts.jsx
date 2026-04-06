import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiStar, FiArrowRight } from 'react-icons/fi';
import { useCartStore } from '../../store/cartStore';
import { useProductStore } from '../../store/productStore';
import { useAuthStore } from '../../store/authStore';

const RelatedProducts = ({ currentProductId, category }) => {
  const { products } = useProductStore();
  const { addToCart } = useCartStore();
  const { role } = useAuthStore();
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [addedToCart, setAddedToCart] = useState({});

  useEffect(() => {
    // Get related products (same category, different product)
    const related = products
      .filter(p => p.category === category && p.id !== currentProductId)
      .slice(0, 4);
    setRelatedProducts(related);
  }, [products, category, currentProductId]);

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    addToCart(product);
    setAddedToCart(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedToCart(prev => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  if (relatedProducts.length === 0) return null;

  return (
    <div className='mt-16 pt-12 border-t border-gray-200'>
      <h2 className='text-3xl md:text-4xl font-bold text-slate-900 mb-2'>Related Products</h2>
      <p className='text-gray-600 mb-8'>You might also like these products</p>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
        {relatedProducts.map((product) => (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className='group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2'
          >
            {/* Image */}
            <div className='relative h-48 bg-gray-100 overflow-hidden'>
              <img
                src={product.image}
                alt={product.name}
                className='w-full h-full object-cover group-hover:scale-110 transition duration-500'
              />
              {product.stock <= 10 && product.stock > 0 && (
                <div className='absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold'>
                  {product.stock} left
                </div>
              )}
              {product.stock === 0 && (
                <div className='absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center'>
                  <span className='text-white font-bold text-lg'>Out of Stock</span>
                </div>
              )}
            </div>

            {/* Content */}
            <div className='p-4'>
              {/* Rating */}
              <div className='flex items-center space-x-1 mb-2'>
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < (product.rating || 4) ? 'text-yellow-400' : 'text-gray-300'}>
                    ★
                  </span>
                ))}
                <span className='text-xs text-gray-500 ml-2'>(${product.price})</span>
              </div>

              {/* Name */}
              <h3 className='font-bold text-slate-900 line-clamp-2 group-hover:text-teal-600 transition mb-2'>
                {product.name}
              </h3>

              {/* Price */}
              <div className='flex items-baseline space-x-2 mb-4'>
                <span className='text-2xl font-bold text-transparent bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text'>
                  ${product.price}
                </span>
                <span className='text-sm text-gray-500 line-through'>
                  ${(product.price * 1.3).toFixed(2)}
                </span>
              </div>

              {/* Stock Status */}
              <div className='mb-4'>
                {product.stock > 0 ? (
                  <span className='inline-block bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full'>
                    In Stock
                  </span>
                ) : (
                  <span className='inline-block bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full'>
                    Out of Stock
                  </span>
                )}
              </div>

              {/* Add to Cart Button */}
              {role === 'user' || role === null ? (
                <button
                  onClick={(e) => handleAddToCart(product, e)}
                  disabled={product.stock === 0}
                  className={`w-full py-2 rounded-lg font-semibold flex items-center justify-center space-x-2 transition ${
                    addedToCart[product.id]
                      ? 'bg-green-500 text-white'
                      : product.stock === 0
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white'
                  }`}
                >
                  {addedToCart[product.id] ? (
                    <>
                      <span>✓ Added</span>
                    </>
                  ) : (
                    <>
                      <FiShoppingCart size={18} />
                      <span>Add</span>
                    </>
                  )}
                </button>
              ) : role === 'vendor' ? (
                <div className='w-full py-2 rounded-lg font-semibold flex items-center justify-center bg-orange-200 text-orange-700 text-sm'>
                  Vendors cannot purchase
                </div>
              ) : (
                <div className='w-full py-2 rounded-lg font-semibold flex items-center justify-center bg-red-200 text-red-700 text-sm'>
                  Admins cannot purchase
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
