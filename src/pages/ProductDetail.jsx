import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProductStore } from '../store/productStore';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import ReviewsAndRatings from '../components/products/ReviewsAndRatings';
import RelatedProducts from '../components/products/RelatedProducts';
import { FiShoppingCart, FiCheck, FiTruck, FiShield, FiRotateCcw, FiStar } from 'react-icons/fi';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, currentProduct, getProductById, checkStock } = useProductStore();
  const { addToCart } = useCartStore();
  const { role } = useAuthStore();
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [stockAvailable, setStockAvailable] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      await getProductById(id);
      setLoading(false);
    };
    loadProduct();
  }, [id, getProductById]);

  useEffect(() => {
    if (currentProduct) {
      const checkAvailability = async () => {
        const available = await checkStock(currentProduct.id, quantity);
        setStockAvailable(available);
      };
      checkAvailability();
    }
  }, [quantity, currentProduct, checkStock]);

  const handleAddToCart = () => {
    if (currentProduct && stockAvailable) {
      const itemToAdd = { ...currentProduct, quantity };
      addToCart(itemToAdd);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className='flex items-center justify-center min-h-[600px]'>
        <div className='text-center'>
          <div className='inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600'></div>
          <p className='mt-4 text-gray-600'>Loading product...</p>
        </div>
      </div>
    );
  }

  if (!currentProduct) {
    return (
      <div className='min-h-[600px] flex items-center justify-center bg-gradient-to-br from-slate-50 to-gray-100'>
        <div className='text-center'>
          <div className='text-6xl mb-4'>❌</div>
          <h2 className='text-2xl font-bold text-slate-900 mb-2'>Product Not Found</h2>
          <p className='text-gray-600 mb-6'>The product you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/products')}
            className='bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-8 py-3 rounded-lg font-bold'
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 to-gray-100'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12'>
        {/* Breadcrumb */}
        <div className='mb-8 flex items-center space-x-2 text-sm text-gray-600'>
          <button onClick={() => navigate('/')} className='hover:text-teal-600'>Home</button>
          <span>/</span>
          <button onClick={() => navigate('/products')} className='hover:text-teal-600'>Products</button>
          <span>/</span>
          <span className='text-teal-600 font-semibold'>{currentProduct.name}</span>
        </div>

        {/* Main Product Section */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16'>
          {/* Product Image */}
          <div className='bg-white rounded-xl shadow-lg overflow-hidden'>
            <div className='relative bg-gradient-to-br from-slate-100 to-gray-200 aspect-square flex items-center justify-center'>
              <img
                src={currentProduct.image || (currentProduct.images && currentProduct.images[0]) || 'https://via.placeholder.com/500x500?text=No+Image'}
                alt={currentProduct.name}
                className='w-full h-full object-cover hover:scale-105 transition duration-500'
              />
              {currentProduct.stock <= 5 && currentProduct.stock > 0 && (
                <div className='absolute top-6 left-6 bg-orange-500 text-white px-4 py-2 rounded-lg font-bold text-sm'>
                  Only {currentProduct.stock} left!
                </div>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className='flex flex-col justify-between'>
            {/* Header */}
            <div>
              <div className='mb-4'>
                <span className='inline-block bg-teal-100 text-teal-700 text-sm font-bold px-4 py-2 rounded-full'>
                  {currentProduct.category}
                </span>
              </div>

              <h1 className='text-3xl md:text-4xl font-bold text-slate-900 mb-4 leading-tight'>
                {currentProduct.name}
              </h1>

              {/* Rating */}
              <div className='flex items-center space-x-3 mb-6'>
                <div className='flex text-yellow-400 text-lg'>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < (currentProduct.rating || 4) ? '★' : '☆'}>
                      ★
                    </span>
                  ))}
                </div>
                <span className='text-gray-600 font-semibold'>(127 customer reviews)</span>
              </div>

              {/* Price Section */}
              <div className='mb-6 pb-6 border-b border-gray-200'>
                <div className='flex items-baseline space-x-3 mb-3'>
                  <div className='text-4xl font-bold text-transparent bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text'>
                    ${currentProduct.price.toFixed(2)}
                  </div>
                  <div className='text-xl text-gray-400 line-through'>
                    ${(currentProduct.price * 1.3).toFixed(2)}
                  </div>
                  <div className='bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-bold'>
                    -23% OFF
                  </div>
                </div>
                <p className='text-green-600 font-semibold'>You save ${(currentProduct.price * 0.3).toFixed(2)}</p>
              </div>

              {/* Description */}
              <p className='text-gray-700 text-lg mb-6 leading-relaxed'>
                {currentProduct.description}
              </p>

              {/* Stock Status */}
              <div className='mb-6'>
                {currentProduct.stock > 0 ? (
                  <div className='flex items-center space-x-2'>
                    <FiCheck className='text-green-600 text-xl' />
                    <span className='text-green-600 font-semibold text-lg'>In Stock ({currentProduct.stock} available)</span>
                  </div>
                ) : (
                  <div className='flex items-center space-x-2'>
                    <span className='text-red-600 font-semibold text-lg'>Out of Stock</span>
                  </div>
                )}
              </div>
            </div>

            {/* Features */}
            {currentProduct.features && (
              <div className='mb-8 pb-8 border-t border-gray-200'>
                <h3 className='font-bold text-lg text-slate-900 mb-4'>Key Features</h3>
                <ul className='space-y-2'>
                  {currentProduct.features.map((feature, i) => (
                    <li key={i} className='flex items-start space-x-3 text-gray-700'>
                      <FiCheck className='text-green-600 flex-shrink-0 mt-0.5' />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className='space-y-4'>
              <div className='flex items-center space-x-4'>
                <label className='font-bold text-gray-900'>Quantity:</label>
                <div className='flex items-center border-2 border-gray-300 rounded-lg'>
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity === 1}
                    className='px-4 py-2 text-gray-600 hover:bg-gray-100 disabled:opacity-50'
                  >
                    −
                  </button>
                  <input
                    type='number'
                    min='1'
                    max={Math.min(100, currentProduct.stock)}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className='w-16 text-center border-l border-r border-gray-300 py-2 focus:outline-none font-bold'
                  />
                  <button
                    onClick={() => setQuantity(Math.min(Math.min(100, currentProduct.stock), quantity + 1))}
                    disabled={quantity >= currentProduct.stock}
                    className='px-4 py-2 text-gray-600 hover:bg-gray-100 disabled:opacity-50'
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Button - Only for Customers */}
              {role === 'user' || role === null ? (
                <button
                  onClick={handleAddToCart}
                  disabled={!currentProduct.stock}
                  className={`w-full py-4 rounded-lg font-bold text-lg flex items-center justify-center space-x-2 transition transform ${
                    added
                      ? 'bg-green-500 text-white'
                      : currentProduct.stock > 0
                      ? 'bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white hover:scale-105 active:scale-95'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <FiShoppingCart className='text-2xl' />
                  <span>{added ? '✓ Added to Cart' : 'Add to Cart'}</span>
                </button>
              ) : role === 'vendor' ? (
                <div className='w-full py-4 rounded-lg font-bold text-lg flex items-center justify-center bg-orange-200 text-orange-700'>
                  Vendors cannot purchase items
                </div>
              ) : (
                <div className='w-full py-4 rounded-lg font-bold text-lg flex items-center justify-center bg-red-200 text-red-700'>
                  Admins cannot purchase items
                </div>
              )}
            </div>

            {/* Trust Badges */}
            <div className='mt-8 grid grid-cols-3 gap-4 pt-8 border-t border-gray-200'>
              {[
                { icon: FiTruck, label: 'Free Shipping', desc: 'Over $50' },
                { icon: FiRotateCcw, label: '30-Day', desc: 'Returns' },
                { icon: FiShield, label: 'Secure', desc: 'Payment' }
              ].map((badge, idx) => {
                const IconComponent = badge.icon;
                return (
                  <div key={idx} className='text-center'>
                    <div className='flex justify-center mb-2'>
                      <div className='bg-teal-100 p-3 rounded-lg'>
                        <IconComponent className='text-teal-600 text-xl' />
                      </div>
                    </div>
                    <p className='text-sm font-semibold text-slate-900'>{badge.label}</p>
                    <p className='text-xs text-gray-500'>{badge.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Vendor Info */}
            <div className='mt-8 pt-8 border-t border-gray-200'>
              <h3 className='font-bold text-slate-900 mb-2'>Seller</h3>
              <p className='text-teal-600 font-semibold text-lg'>{currentProduct.vendor || 'ShopHub Official'}</p>
              <p className='text-sm text-gray-600 mt-2'>✓ Verified Seller • 4.8★ Rating</p>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className='bg-white rounded-xl shadow-lg p-8 md:p-12 mb-16'>
          <ReviewsAndRatings productId={currentProduct.id} productName={currentProduct.name} />
        </div>

        {/* Related Products */}
        <div className='bg-white rounded-xl shadow-lg p-8 md:p-12'>
          <RelatedProducts currentProductId={currentProduct.id} category={currentProduct.category} />
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
