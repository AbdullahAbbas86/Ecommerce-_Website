import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronDown } from 'react-icons/fi';

const CategoryMenu = () => {
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const categories = [
    { name: 'Electronics', subcategories: ['Headphones', 'Cables', 'Webcams', 'Power Banks'] },
    { name: 'Accessories', subcategories: ['Phone Accessories', 'Computer Accessories', 'Smart Devices'] },
    { name: 'Peripherals', subcategories: ['Keyboards', 'Mice', 'Monitors', 'Speakers'] },
    { name: 'Storage', subcategories: ['USB Drives', 'External HDDs', 'Memory Cards'] }
  ];

  return (
    <div className='bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800 sticky top-[120px] z-40'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-start'>
          {categories.map((category) => (
            <div
              key={category.name}
              className='relative group'
              onMouseEnter={() => setHoveredCategory(category.name)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              {/* Category Button */}
              <Link
                to={`/products?category=${category.name.toLowerCase()}`}
                className='px-6 py-4 flex items-center space-x-2 text-white font-semibold hover:text-teal-400 transition group-hover:text-teal-400'
              >
                <span>{category.name}</span>
                <FiChevronDown 
                  size={16} 
                  className='transition-transform group-hover:rotate-180'
                />
              </Link>

              {/* Dropdown Subcategories */}
              {hoveredCategory === category.name && (
                <div className='absolute left-0 top-full mt-0 bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700 shadow-2xl py-2 min-w-max rounded-b-lg'>
                  {category.subcategories.map((sub) => (
                    <Link
                      key={sub}
                      to={`/products?category=${category.name.toLowerCase()}&sub=${sub.toLowerCase().replace(/\s+/g, '-')}`}
                      className='block px-6 py-3 text-sm text-gray-300 hover:text-teal-300 hover:bg-slate-700 transition whitespace-nowrap'
                    >
                      {sub}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryMenu;
