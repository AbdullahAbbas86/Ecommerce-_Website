import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronDown, FiMenu, FiX } from 'react-icons/fi';

const CategoryMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null);

  const categories = [
    { name: 'Electronics', subcategories: ['Headphones', 'Cables', 'Webcams', 'Power Banks'] },
    { name: 'Accessories', subcategories: ['Phone Accessories', 'Computer Accessories', 'Smart Devices'] },
    { name: 'Peripherals', subcategories: ['Keyboards', 'Mice', 'Monitors', 'Speakers'] },
    { name: 'Storage', subcategories: ['USB Drives', 'External HDDs', 'Memory Cards'] }
  ];

  const toggleCategory = (categoryName) => {
    setExpandedCategory(expandedCategory === categoryName ? null : categoryName);
  };

  return (
    <div className='bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800 sticky top-[120px] z-40'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className='flex items-center space-x-2 py-2 hover:text-teal-400 transition text-white font-bold'
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          <span className='text-sm'>Categories</span>
        </button>

        {/* Expandable Categories Menu - 1/4 Width */}
        {isOpen && (
          <div className='absolute left-0 top-full mt-0 bg-gradient-to-b from-slate-900 to-slate-800 border-r border-slate-700 w-1/4 max-w-xs min-w-max shadow-2xl z-50 rounded-br-lg'>
            <div className='py-3'>
              {categories.map((category) => (
                <div key={category.name} className='border-b border-slate-700 last:border-b-0'>
                  <button
                    onClick={() => toggleCategory(category.name)}
                    className='w-full px-4 py-3 flex items-center justify-between hover:bg-slate-700 transition text-left text-sm font-semibold text-white group'
                  >
                    <Link
                      to={`/products?category=${category.name.toLowerCase()}`}
                      className='flex-1 hover:text-teal-300 transition'
                      onClick={(e) => e.stopPropagation()}
                    >
                      {category.name}
                    </Link>
                    <FiChevronDown 
                      size={16} 
                      className={`transition-transform flex-shrink-0 ${expandedCategory === category.name ? 'rotate-180' : ''}`}
                    />
                  </button>
                  
                  {/* Expandable Subcategories */}
                  {expandedCategory === category.name && (
                    <div className='bg-slate-800 pl-4 space-y-2 py-2'>
                      {category.subcategories.map((sub) => (
                        <Link
                          key={sub}
                          to={`/products?category=${category.name.toLowerCase()}&sub=${sub.toLowerCase()}`}
                          className='block text-xs text-gray-300 hover:text-teal-300 py-1 transition pl-2 border-l border-teal-500'
                        >
                          • {sub}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryMenu;
