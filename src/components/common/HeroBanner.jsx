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
        <div className='absolute right-0 top-0 h-full w-1/2 hidden lg:flex items-center justify-center'>
          <div className='relative'>
            <div className='w-96 h-96 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-3xl opacity-10 blur-2xl'></div>
            <div className='absolute inset-0 bg-gradient-to-br from-transparent via-cyan-300 to-transparent opacity-5 rounded-3xl'></div>
          </div>
        </div>
      </div>

      {/* Featured Categories */}
      <div className='bg-white py-12 md:py-16 border-b border-gray-100'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <h2 className='text-3xl font-bold text-center text-slate-900 mb-12'>Popular Categories</h2>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            {[
              { name: 'Electronics', icon: '📱', color: 'from-blue-500 to-blue-600' },
              { name: 'Accessories', icon: '🎧', color: 'from-purple-500 to-purple-600' },
              { name: 'Peripherals', icon: '⌨️', color: 'from-green-500 to-green-600' },
              { name: 'Storage', icon: '💾', color: 'from-orange-500 to-orange-600' }
            ].map((category, idx) => (
              <Link
                key={idx}
                to={`/products?category=${category.name.toLowerCase()}`}
                className={`bg-gradient-to-br ${category.color} rounded-xl p-8 text-white text-center group hover:shadow-2xl transition transform hover:scale-105`}
              >
                <div className='text-5xl mb-4'>{category.icon}</div>
                <h3 className='text-xl font-bold'>{category.name}</h3>
                <p className='mt-2 text-sm opacity-90 group-hover:opacity-100'>Explore →</p>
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
