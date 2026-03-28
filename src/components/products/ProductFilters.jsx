import React, { useState } from 'react';
import { FiChevronDown, FiX } from 'react-icons/fi';

const ProductFilters = ({ onFilterChange, onCategoryChange, onPriceChange, onClearFilters }) => {
  const [expandedCategory, setExpandedCategory] = useState(true);
  const [expandedPrice, setExpandedPrice] = useState(true);
  const [expandedRating, setExpandedRating] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedRating, setSelectedRating] = useState(null);

  const categories = [
    { name: 'Electronics', count: 120 },
    { name: 'Accessories', count: 250 },
    { name: 'Peripherals', count: 180 },
    { name: 'Storage', count: 90 }
  ];

  const handleCategoryClick = (category) => {
    const newCategory = selectedCategory === category ? '' : category;
    setSelectedCategory(newCategory);
    onCategoryChange(newCategory);
  };

  const handlePriceChange = (newRange) => {
    setPriceRange(newRange);
    onPriceChange(newRange);
  };

  const handleRatingChange = (rating) => {
    const newRating = selectedRating === rating ? null : rating;
    setSelectedRating(newRating);
    onFilterChange(newRating);
  };

  const handleClearAll = () => {
    setSelectedCategory('');
    setPriceRange([0, 1000]);
    setSelectedRating(null);
    onCategoryChange('');
    onPriceChange([0, 1000]);
    onFilterChange(null);
    if (onClearFilters) onClearFilters();
  };

  return (
    <div className='bg-white rounded-xl shadow-lg p-6 h-fit'>
      <h3 className='text-2xl font-bold text-slate-900 mb-6'>Filters</h3>

      {/* Category Filter */}
      <div className='mb-6 border-b pb-6'>
        <button
          onClick={() => setExpandedCategory(!expandedCategory)}
          className='w-full flex items-center justify-between text-lg font-bold text-slate-900 hover:text-teal-600'
        >
          <span>Categories</span>
          <FiChevronDown className={`transition ${expandedCategory ? 'rotate-180' : ''}`} />
        </button>

        {expandedCategory && (
          <div className='mt-4 space-y-3'>
            {categories.map((cat, idx) => (
              <label key={idx} className='flex items-center cursor-pointer hover:text-teal-600'>
                <input
                  type='checkbox'
                  checked={selectedCategory === cat.name}
                  onChange={() => handleCategoryClick(cat.name)}
                  className='w-4 h-4 text-teal-600 rounded cursor-pointer'
                />
                <span className='ml-3 text-gray-700'>{cat.name}</span>
                <span className='ml-auto text-sm text-gray-500'>({cat.count})</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Filter */}
      <div className='mb-6 border-b pb-6'>
        <button
          onClick={() => setExpandedPrice(!expandedPrice)}
          className='w-full flex items-center justify-between text-lg font-bold text-slate-900 hover:text-teal-600'
        >
          <span>Price Range</span>
          <FiChevronDown className={`transition ${expandedPrice ? 'rotate-180' : ''}`} />
        </button>

        {expandedPrice && (
          <div className='mt-4'>
            <div className='space-y-4'>
              <div>
                <label className='text-sm text-gray-600'>Min Price: ${priceRange[0]}</label>
                <input
                  type='range'
                  min='0'
                  max='1000'
                  value={priceRange[0]}
                  onChange={(e) => {
                    const val = Math.min(parseInt(e.target.value), priceRange[1]);
                    handlePriceChange([val, priceRange[1]]);
                  }}
                  className='w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer'
                />
              </div>
              <div>
                <label className='text-sm text-gray-600'>Max Price: ${priceRange[1]}</label>
                <input
                  type='range'
                  min='0'
                  max='1000'
                  value={priceRange[1]}
                  onChange={(e) => {
                    const val = Math.max(parseInt(e.target.value), priceRange[0]);
                    handlePriceChange([priceRange[0], val]);
                  }}
                  className='w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer'
                />
              </div>
            </div>
            <div className='mt-4 flex space-x-2'>
              {[
                { label: 'Under $50', range: [0, 50] },
                { label: '$50-$150', range: [50, 150] },
                { label: '$150-$500', range: [150, 500] }
              ].map((range, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePriceChange(range.range)}
                  className='flex-1 bg-gray-100 hover:bg-teal-100 text-gray-700 hover:text-teal-700 px-3 py-2 rounded text-sm transition'
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Rating Filter */}
      <div className='mb-6'>
        <button
          onClick={() => setExpandedRating(!expandedRating)}
          className='w-full flex items-center justify-between text-lg font-bold text-slate-900 hover:text-teal-600'
        >
          <span>Rating</span>
          <FiChevronDown className={`transition ${expandedRating ? 'rotate-180' : ''}`} />
        </button>

        {expandedRating && (
          <div className='mt-4 space-y-3'>
            {[5, 4, 3, 2, 1].map((rating, idx) => (
              <label key={idx} className='flex items-center cursor-pointer hover:text-teal-600'>
                <input
                  type='radio'
                  name='rating'
                  checked={selectedRating === rating}
                  onChange={() => handleRatingChange(rating)}
                  className='w-4 h-4 text-teal-600 cursor-pointer'
                />
                <span className='ml-3 text-gray-700 flex items-center space-x-1'>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
                      ★
                    </span>
                  ))}
                  <span className='text-sm'>& Up</span>
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Clear Filters */}
      {(selectedCategory || selectedRating || priceRange[0] !== 0 || priceRange[1] !== 1000) && (
        <button
          onClick={handleClearAll}
          className='w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white py-2 rounded-lg font-semibold flex items-center justify-center space-x-2 transition'
        >
          <FiX /> Clear All
        </button>
      )}
    </div>
  );
};

export default ProductFilters;
