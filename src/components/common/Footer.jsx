import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className='bg-gray-900 text-white py-12 mt-16'>
      <div className='max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8'>
        
        {/* About */}
        <div>
          <h3 className='text-xl font-bold mb-4'>ShopHub</h3>
          <p className='text-gray-400'>
            Your trusted multi-vendor e-commerce platform.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className='font-bold mb-4'>Quick Links</h4>
          <ul className='space-y-2 text-gray-400'>
            <li><Link to='/products' className='hover:text-white'>Products</Link></li>
            <li><Link to='/about' className='hover:text-white'>About</Link></li>
            <li><Link to='/contact' className='hover:text-white'>Contact</Link></li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h4 className='font-bold mb-4'>Policies</h4>
          <ul className='space-y-2 text-gray-400'>
            <li><a href='#' className='hover:text-white'>Privacy Policy</a></li>
            <li><a href='#' className='hover:text-white'>Terms & Conditions</a></li>
            <li><a href='#' className='hover:text-white'>Shipping Info</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className='font-bold mb-4'>Contact</h4>
          <p className='text-gray-400'>Email: support@shophub.com</p>
          <p className='text-gray-400'>Phone: +1 (555) 123-4567</p>
        </div>
      </div>

      <div className='border-t border-gray-700 mt-8 pt-8 text-center text-gray-400'>
        <p>&copy; 2024 ShopHub. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;