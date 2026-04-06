import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiTrendingUp, FiShield, FiTruck } from 'react-icons/fi';

const HeroBanner = () => {
  return (
    <>
      {/* Main Hero Banner */}
      <div className='relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-slate-900 via-cyan-800 to-teal-900 overflow-hidden'>
        {/* Animated Background Elements */}
        <div className='absolute inset-0 overflow-hidden'>
          <div className='absolute -top-40 -right-40 w-80 h-80 bg-teal-500 rounded-full blur-3xl opacity-20 animate-pulse'></div>
          <div className='absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full blur-3xl opacity-20 animate-pulse'></div>
        </div>

        {/* Content */}
        <div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-start'>
          <div className='max-w-2xl'>
            <h1 className='text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight'>
              Discover the <span className='bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent'>Best Digital Products</span>
            </h1>
            <p className='text-lg sm:text-xl text-gray-200 mb-8 max-w-xl'>
              Explore our curated collection of premium electronics, accessories, and peripherals at unbeatable prices.
            </p>
            
            {/* CTA Buttons */}
            <div className='flex flex-col sm:flex-row gap-4'>
              <Link
                to='/products'
                className='bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-8 py-4 rounded-lg font-bold flex items-center justify-center space-x-2 transition transform hover:scale-105'
              >
                <span>Shop Now</span>
                <FiArrowRight />
              </Link>
              <Link
                to='/about'
                className='border-2 border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 rounded-lg font-bold transition'
              >
                Learn More
              </Link>
            </div>

            {/* Trust Badges */}
            <div className='mt-12 flex flex-col sm:flex-row gap-6 sm:gap-8'>
              <div className='flex items-center space-x-3'>
                <div className='bg-teal-500 bg-opacity-20 p-3 rounded-lg'>
                  <FiTruck className='text-teal-400 text-2xl' />
                </div>
                <div>
                  <p className='text-sm text-gray-400'>Free Shipping</p>
                  <p className='text-white font-semibold'>On orders over $50</p>
                </div>
              </div>
              <div className='flex items-center space-x-3'>
                <div className='bg-teal-500 bg-opacity-20 p-3 rounded-lg'>
                  <FiShield className='text-teal-400 text-2xl' />
                </div>
                <div>
                  <p className='text-sm text-gray-400'>Secure Payment</p>
                  <p className='text-white font-semibold'>100% safe transactions</p>
                </div>
              </div>
              <div className='flex items-center space-x-3'>
                <div className='bg-teal-500 bg-opacity-20 p-3 rounded-lg'>
                  <FiTrendingUp className='text-teal-400 text-2xl' />
                </div>
                <div>
                  <p className='text-sm text-gray-400'>Best Prices</p>
                  <p className='text-white font-semibold'>Guaranteed lowest cost</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Image Area */}
        <div className='absolute right-0 top-0 h-full w-1/2 hidden lg:flex items-center justify-center pr-8'>
          <img 
            src='https://images.pexels.com/photos/33357410/pexels-photo-33357410.png'
            alt='Digital Products'
            className='w-4/5 h-4/5 object-cover rounded-3xl shadow-2xl'
          />
        </div>
      </div>

      {/* Featured Categories */}
      <div className='bg-white py-12 md:py-16 border-b border-gray-100'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <h2 className='text-3xl font-bold text-center text-slate-900 mb-12'>Popular Categories</h2>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {[
              { 
                name: 'Electronics', 
                backgroundImage: 'pexels-tanhatamannasyed-35673123.jpg',
                category: 'electronics'
              },
              { 
                name: 'Accessories', 
                backgroundImage: 'pexels-kampus-8636603.jpg',
                category: 'accessories'
              },
              { 
                name: 'Laptops & Computers', 
                backgroundImage: 'pexels-thngocbich-25450654.jpg',
                category: 'laptops'
              }
            ].map((category, idx) => (
              <Link
                key={idx}
                to={`/products?category=${category.category}`}
                className='relative group overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105 h-64'
              >
                <div
                  className='absolute inset-0 group-hover:scale-110 transition duration-300'
                  style={{
                    backgroundImage: `url(/images/${category.backgroundImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                />
                <div className='absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-55 transition flex flex-col items-center justify-center'>
                  <h3 className='text-3xl font-bold text-white mb-3 drop-shadow-lg'>{category.name}</h3>
                  <p className='text-white text-lg font-semibold group-hover:translate-y-1 transition drop-shadow-lg'>Explore →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Promotional Banner */}
      <div className='bg-gradient-to-r from-red-600 to-pink-600 text-white py-8'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <h3 className='text-2xl md:text-3xl font-bold mb-2'>🎉 Flash Sale - Up to 40% Off!</h3>
          <p className='text-lg opacity-90'>Limited time offer on selected items. Hurry up!</p>
        </div>
      </div>
    </>
  );
};

export default HeroBanner;
