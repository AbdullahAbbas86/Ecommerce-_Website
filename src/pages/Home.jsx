import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HeroBanner from '../components/common/HeroBanner';
import ProductCarousel from '../components/common/ProductCarousel';
import { FiBox, FiAward, FiTrendingUp, FiUsers } from 'react-icons/fi';
import { useProductStore } from '../store/productStore';

const Home = () => {
  const { products, fetchAllProducts } = useProductStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      await fetchAllProducts();
      setLoading(false);
    };
    loadProducts();
  }, [fetchAllProducts]);

  return (
    <div className='bg-white'>
      {/* Hero Banner */}
      <HeroBanner />

      {/* Featured Products Carousel */}
      <div className='py-16 md:py-24 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='mb-12'>
            <h2 className='text-3xl md:text-4xl font-bold text-slate-900 mb-4'>
              Featured Products
            </h2>
            <p className='text-gray-600 text-lg'>Explore our best-selling items with premium quality</p>
          </div>
          {!loading && <ProductCarousel products={products} />}
        </div>
      </div>

      {/* Statistics Section */}
      <div className='bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16 md:py-24'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
            {[
              { icon: FiUsers, number: '10M+', label: 'Happy Customers' },
              { icon: FiBox, number: '5K+', label: 'Products' },
              { icon: FiAward, number: '100%', label: 'Authentic' },
              { icon: FiTrendingUp, number: '24/7', label: 'Support' }
            ].map((stat, idx) => {
              const IconComponent = stat.icon;
              return (
                <div key={idx} className='text-center'>
                  <div className='flex justify-center mb-4'>
                    <div className='bg-teal-500 bg-opacity-20 p-4 rounded-lg'>
                      <IconComponent className='text-4xl text-teal-400' />
                    </div>
                  </div>
                  <div className='text-3xl md:text-4xl font-bold text-teal-400 mb-2'>
                    {stat.number}
                  </div>
                  <p className='text-gray-300 text-lg'>{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className='py-16 md:py-24'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <h2 className='text-3xl md:text-4xl font-bold text-center text-slate-900 mb-12'>
            How It Works
          </h2>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
            {[
              {
                step: '1',
                title: 'Browse',
                description: 'Explore thousands of products across different categories'
              },
              {
                step: '2',
                title: 'Select',
                description: 'Choose your favorite products and add them to cart'
              },
              {
                step: '3',
                title: 'Checkout',
                description: 'Securely pay using your preferred payment method'
              },
              {
                step: '4',
                title: 'Receive',
                description: 'Get fast shipping delivered to your doorstep'
              }
            ].map((step, idx) => (
              <div key={idx} className='text-center'>
                <div className='mx-auto w-16 h-16 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full flex items-center justify-center mb-6'>
                  <span className='text-2xl font-bold text-white'>{step.step}</span>
                </div>
                <h3 className='text-xl font-bold text-slate-900 mb-3'>{step.title}</h3>
                <p className='text-gray-600'>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className='bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-16 md:py-24'>
        <div className='max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <h2 className='text-3xl md:text-4xl font-bold mb-4'>Stay Updated</h2>
          <p className='text-xl opacity-90 mb-8'>Subscribe to get exclusive offers and updates on new products</p>
          <form className='flex flex-col sm:flex-row gap-4'>
            <input
              type='email'
              placeholder='Enter your email'
              className='flex-1 px-6 py-4 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-white'
            />
            <button
              type='submit'
              className='bg-white text-teal-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold transition'
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* CTA Section */}
      <div className='py-16'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <h2 className='text-3xl font-bold text-slate-900 mb-4'>Ready to Shop?</h2>
          <p className='text-gray-600 text-lg mb-8 max-w-2xl mx-auto'>
            Discover amazing products at unbeatable prices. Free shipping on orders over $50!
          </p>
          <Link
            to='/products'
            className='inline-block bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-8 py-4 rounded-lg font-bold transition transform hover:scale-105'
          >
            Start Shopping Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;