import React from 'react';
import { FiCheck, FiAward, FiUsers, FiTrendingUp, FiTarget, FiHeart } from 'react-icons/fi';

const About = () => {
  return (
    <div className='bg-white'>
      {/* Hero Section */}
      <div className='bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16 md:py-24'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <h1 className='text-4xl md:text-5xl font-bold mb-6'>About ShopHub</h1>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto'>
            Your trusted destination for premium digital products. We're committed to delivering quality, value, and exceptional customer service.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className='py-16 md:py-24'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
            <div>
              <h2 className='text-3xl font-bold text-slate-900 mb-6'>Our Mission</h2>
              <p className='text-gray-700 text-lg mb-4'>
                At ShopHub, we believe that everyone deserves access to high-quality digital products at fair prices. Our mission is to make online shopping convenient, affordable, and enjoyable for millions of customers worldwide.
              </p>
              <p className='text-gray-700 text-lg mb-6'>
                We work directly with trusted suppliers to bring you the best selection of electronics, accessories, and peripherals, ensuring authenticity and quality on every purchase.
              </p>
              <div className='space-y-4'>
                {[
                  'Premium product selection',
                  'Competitive pricing',
                  'Fast & free shipping',
                  'Secure transactions'
                ].map((item, idx) => (
                  <div key={idx} className='flex items-center space-x-3'>
                    <div className='bg-teal-100 p-2 rounded-lg'>
                      <FiCheck className='text-teal-600 text-xl' />
                    </div>
                    <span className='text-gray-700 font-semibold'>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className='relative'>
              <div className='absolute inset-0 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-2xl blur-2xl opacity-20'></div>
              <div className='relative bg-gradient-to-br from-slate-50 to-gray-100 rounded-2xl p-12 text-center'>
                <div className='text-6xl font-bold text-transparent bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text mb-2'>10M+</div>
                <p className='text-gray-600 font-semibold'>Happy Customers</p>
                <hr className='my-6' />
                <div className='text-5xl font-bold text-transparent bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text mb-2'>5K+</div>
                <p className='text-gray-600 font-semibold'>Products Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className='bg-gray-50 py-16 md:py-24'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <h2 className='text-3xl font-bold text-center text-slate-900 mb-12'>Our Core Values</h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {[
              {
                icon: FiTarget,
                title: 'Customer First',
                description: 'Your satisfaction is our top priority. We listen, learn, and continuously improve our service.'
              },
              {
                icon: FiAward,
                title: 'Quality Assurance',
                description: 'Every product is carefully selected and verified for authenticity and quality standards.'
              },
              {
                icon: FiHeart,
                title: 'Integrity',
                description: 'We operate with transparency and honesty in every transaction and interaction.'
              }
            ].map((value, idx) => {
              const IconComponent = value.icon;
              return (
                <div key={idx} className='bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition'>
                  <div className='bg-gradient-to-r from-teal-100 to-cyan-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6'>
                    <IconComponent className='text-teal-600 text-3xl' />
                  </div>
                  <h3 className='text-xl font-bold text-slate-900 mb-3'>{value.title}</h3>
                  <p className='text-gray-600'>{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className='py-16 md:py-24'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <h2 className='text-3xl font-bold text-center text-slate-900 mb-12'>Why Choose ShopHub?</h2>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
            {[
              {
                title: '🚀 Fast Delivery',
                description: 'Quick processing and shipping to get your products when you need them.'
              },
              {
                title: '💳 Secure Payment',
                description: 'Multiple payment options with 100% encrypted transactions.'
              },
              {
                title: '🔄 Easy Returns',
                description: '30-day money-back guarantee with hassle-free return process.'
              },
              {
                title: '📞 24/7 Support',
                description: 'Our dedicated support team is always ready to help via chat, email, or phone.'
              },
              {
                title: '⭐ Verified Reviews',
                description: 'Real customer reviews and ratings to help you make informed decisions.'
              },
              {
                title: '🎁 Loyalty Rewards',
                description: 'Earn points on every purchase and redeem for exclusive discounts.'
              }
            ].map((item, idx) => (
              <div key={idx} className='bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-8 border border-teal-100'>
                <h3 className='text-xl font-bold text-slate-900 mb-3'>{item.title}</h3>
                <p className='text-gray-700'>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className='bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-16'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <h2 className='text-3xl font-bold mb-4'>Ready to Join Our Community?</h2>
          <p className='text-lg opacity-90 mb-8 max-w-2xl mx-auto'>
            Start shopping with ShopHub today and experience the difference.
          </p>
          <a
            href='/products'
            className='bg-white text-teal-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-bold transition inline-block'
          >
            Shop Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
