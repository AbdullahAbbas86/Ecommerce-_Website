import React, { useState, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';

const ProductCarousel = ({ products = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [addedToCart, setAddedToCart] = useState({});
  const { addToCart } = useCartStore();
  const { role } = useAuthStore();

  const displayProducts = products.slice(0, 5);

  useEffect(() => {
    if (!isAutoPlay) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % (displayProducts.length || 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlay, displayProducts.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? displayProducts.length - 1 : prev - 1
    );
    setIsAutoPlay(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % displayProducts.length);
    setIsAutoPlay(false);
  };

  const handleAddToCart = () => {
    if (current) {
      addToCart(current);
      setAddedToCart(prev => ({ ...prev, [current.id]: true }));
      setTimeout(() => {
        setAddedToCart(prev => ({ ...prev, [current.id]: false }));
      }, 2000);
    }
  };

  if (!displayProducts.length) return null;

  const current = displayProducts[currentIndex];

  return (
    <div
      className='relative w-full h-[400px] md:h-[500px] bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl overflow-hidden group'
      onMouseEnter={() => setIsAutoPlay(false)}
      onMouseLeave={() => setIsAutoPlay(true)}
    >
      {/* Slide Container */}
      <div className='relative w-full h-full flex items-center'>
        {/* Background Image */}
        {current?.image && (
          <>
            <div className='absolute inset-0 bg-gradient-to-r from-slate-900 via-transparent to-slate-900 z-10'></div>
            <img
              src={current.image}
              alt={current.name}
              className='absolute inset-0 w-full h-full object-cover opacity-30'
            />
          </>
        )}

        {/* Content */}
        <div className='relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8 items-center'>
            {/* Left - Image */}
            <div className='hidden md:flex justify-center'>
              <div className='relative'>
                <div className='absolute -inset-8 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-xl blur-2xl opacity-20'></div>
                <img
                  src={current.image}
                  alt={current.name}
                  className='relative w-64 h-64 object-cover rounded-xl shadow-2xl hover:scale-110 transition duration-500'
                />
              </div>
            </div>

            {/* Right - Content */}
            <div className='text-white'>
              <div className='mb-4'>
                <span className='bg-gradient-to-r from-teal-400 to-cyan-400 text-slate-900 px-4 py-2 rounded-full text-sm font-bold'>
                  Featured Product
                </span>
              </div>
              
              <h2 className='text-3xl md:text-4xl font-bold mb-4 leading-tight'>
                {current.name}
              </h2>

              <p className='text-gray-300 text-lg mb-6 line-clamp-3'>
                {current.description}
              </p>

              {/* Rating and Price */}
              <div className='flex items-center justify-between mb-8'>
                <div>
                  <div className='flex items-center space-x-2'>
                    <div className='flex text-yellow-400'>
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={i < Math.floor(current.rating || 4) ? '★' : '☆'}>
                          ★
                        </span>
                      ))}
                    </div>
                    <span className='text-gray-400'>(127 reviews)</span>
                  </div>
                </div>
              </div>

              {/* Price */}
              <div className='mb-8'>
                <div className='text-5xl font-bold text-transparent bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text'>
                  ${current.price}
                </div>
                <div className='text-gray-400 line-through mt-2'>${current.price * 1.3}</div>
              </div>

              {/* CTA Buttons */}
              <div className='flex space-x-4'>
                <Link
                  to={`/products/${current.id}`}
                  className='bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-8 py-3 rounded-lg font-bold transition transform hover:scale-105'
                >
                  View Details
                </Link>
                
                {role === 'user' || role === null ? (
                  <button 
                    onClick={handleAddToCart}
                    className={`px-8 py-3 rounded-lg font-bold transition ${
                      addedToCart[current.id]
                        ? 'bg-green-500 text-white'
                        : 'border-2 border-teal-400 text-teal-400 hover:bg-teal-400 hover:text-slate-900'
                    }`}
                  >
                    {addedToCart[current.id] ? '✓ Added to Cart' : 'Add to Cart'}
                  </button>
                ) : role === 'vendor' ? (
                  <div className='px-8 py-3 rounded-lg font-bold bg-orange-500 text-white text-center'>
                    Vendors cannot purchase
                  </div>
                ) : (
                  <div className='px-8 py-3 rounded-lg font-bold bg-red-500 text-white text-center'>
                    Admins cannot purchase
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={goToPrevious}
        className='absolute left-4 top-1/2 transform -translate-y-1/2 z-30 bg-white bg-opacity-20 hover:bg-opacity-40 text-white p-2 rounded-full transition opacity-0 group-hover:opacity-100'
      >
        <FiChevronLeft size={24} />
      </button>

      <button
        onClick={goToNext}
        className='absolute right-4 top-1/2 transform -translate-y-1/2 z-30 bg-white bg-opacity-20 hover:bg-opacity-40 text-white p-2 rounded-full transition opacity-0 group-hover:opacity-100'
      >
        <FiChevronRight size={24} />
      </button>

      {/* Indicators */}
      <div className='absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2'>
        {displayProducts.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentIndex(index);
              setIsAutoPlay(false);
            }}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex
                ? 'bg-teal-400 w-8 h-3'
                : 'bg-white bg-opacity-40 hover:bg-opacity-60 w-3 h-3'
            }`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className='absolute top-6 right-6 z-30 bg-black bg-opacity-50 text-white px-4 py-2 rounded-lg text-sm'>
        {currentIndex + 1} / {displayProducts.length}
      </div>
    </div>
  );
};

export default ProductCarousel;
