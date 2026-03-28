import React, { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';

const CategorySidebar = ({ onCategoryChange }) => {
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = [
    { name: 'Electronics', count: 120, subcategories: ['Headphones', 'Cables', 'Webcams', 'Power Banks'] },
    { name: 'Accessories', count: 250, subcategories: ['Phone Accessories', 'Computer Accessories', 'Smart Devices'] },
    { name: 'Peripherals', count: 180, subcategories: ['Keyboards', 'Mice', 'Monitors', 'Speakers'] },
    { name: 'Storage', count: 90, subcategories: ['USB Drives', 'External HDDs', 'Memory Cards'] }
  ];

  const handleCategoryClick = (category) => {
    const newCategory = selectedCategory === category ? null : category;
    setSelectedCategory(newCategory);
    onCategoryChange(newCategory);
  };

  return (
    <div className='bg-white rounded-xl shadow-lg p-6 h-fit'>
      <h3 className='text-2xl font-bold text-slate-900 mb-6'>Categories</h3>

      <div className='space-y-3'>
        {categories.map((cat, idx) => (
          <div key={idx}>
            <button
              onClick={() => handleCategoryClick(cat.name)}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition ${
                selectedCategory === cat.name
                  ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold'
                  : 'bg-gray-50 hover:bg-gray-100 text-slate-900 hover:text-teal-600'
              }`}
            >
              <div className='flex items-center justify-between flex-1'>
                <span>{cat.name}</span>
                <span className={`text-sm ml-2 ${selectedCategory === cat.name ? 'text-white' : 'text-gray-500'}`}>
                  ({cat.count})
                </span>
              </div>
              <FiChevronDown
                className={`ml-2 transition ${
                  expandedCategory === cat.name ? 'rotate-180' : ''
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  setExpandedCategory(expandedCategory === cat.name ? null : cat.name);
                }}
              />
            </button>

            {/* Subcategories */}
            {expandedCategory === cat.name && (
              <div className='mt-2 ml-4 space-y-2 border-l-2 border-teal-300 pl-4'>
                {cat.subcategories.map((sub, subIdx) => (
                  <button
                    key={subIdx}
                    className='block w-full text-left text-sm text-gray-600 hover:text-teal-600 hover:font-semibold transition py-1'
                  >
                    {sub}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySidebar;
