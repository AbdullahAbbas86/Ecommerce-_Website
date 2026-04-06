import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useProductStore } from '../store/productStore';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import ProductFilters from '../components/products/ProductFilters';
import { FiStar, FiShoppingCart } from 'react-icons/fi';

const Products = () => {
  const { products, filteredProducts, fetchAllProducts, searchProducts, filterByCategory, filterBySubcategory } = useProductStore();
  const { addToCart } = useCartStore();
  const { role } = useAuthStore();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popularity');
  const [addedProducts, setAddedProducts] = useState({});
  
  // Filter state
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedRating, setSelectedRating] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      await fetchAllProducts();
      
      // Check for URL search parameters
      const searchQuery = searchParams.get('search');
      const categoryParam = searchParams.get('category');
      const subcategoryParam = searchParams.get('sub');
      
      if (searchQuery) {
        setSearchQuery(searchQuery);
        await searchProducts(searchQuery);
      } else if (subcategoryParam && categoryParam) {
        setSelectedCategory(categoryParam);
        // Convert hyphens to spaces and capitalize: "phone-accessories" -> "Phone Accessories"
        const capitalizedSub = subcategoryParam
          .replace(/-/g, ' ')
          .split(' ')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
        setSelectedSubcategory(capitalizedSub);
        await filterBySubcategory(categoryParam, capitalizedSub);
      } else if (categoryParam) {
        setSelectedCategory(categoryParam);
        await filterByCategory(categoryParam);
      }
      
      setLoading(false);
    };
    loadProducts();
  }, [fetchAllProducts, searchParams, searchProducts, filterByCategory, filterBySubcategory]);

  // Apply all filters
  const applyFilters = (category = selectedCategory, subcategory = selectedSubcategory, price = priceRange, rating = selectedRating) => {
    let result = [...products];

    // Apply category filter
    if (category) {
      result = result.filter(p => p.category === category);
    }

    // Apply subcategory filter
    if (subcategory && category) {
      result = result.filter(p => p.subcategory === subcategory);
    }

    // Apply price filter
    result = result.filter(p => p.price >= price[0] && p.price <= price[1]);

    // Apply rating filter
    if (rating) {
      result = result.filter(p => (p.rating || 0) >= rating);
    }

    return result;
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      await searchProducts(query);
    } else {
      await fetchAllProducts();
    }
  };

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);
    // Filters will be applied in rendering
  };

  const handlePriceChange = (range) => {
    setPriceRange(range);
    // Filters will be applied in rendering
  };

  const handleRatingChange = (rating) => {
    setSelectedRating(rating);
    // Filters will be applied in rendering
  };

  const handleClearFilters = () => {
    setSelectedCategory('');
    setPriceRange([0, 1000]);
    setSelectedRating(null);
  };

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    addToCart(product);
    setAddedProducts({ ...addedProducts, [product.id]: true });
    setTimeout(() => {
      setAddedProducts({ ...addedProducts, [product.id]: false });
    }, 2000);
  };

  // Get filtered products
  const filteredByFilters = applyFilters(selectedCategory, selectedSubcategory, priceRange, selectedRating);
  const filteredBySearch = searchQuery.trim() ? filteredProducts : filteredByFilters;

  const getSortedProducts = () => {
    const items = [...filteredBySearch];
    switch (sortBy) {
      case 'price-low':
        return items.sort((a, b) => a.price - b.price);
      case 'price-high':
        return items.sort((a, b) => b.price - a.price);
      case 'newest':
        return items.reverse();
      case 'rating':
        return items.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      default:
        return items;
    }
  };

  const displayProducts = getSortedProducts();

  if (loading) {
    return (
      <div className='flex items-center justify-center min-h-[600px]'>
        <div className='text-center'>
          <div className='inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600'></div>
          <p className='mt-4 text-gray-600'>Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 py-12'>
      {/* Ads Banner */}
      <div className='bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 text-white py-6 mb-8 shadow-xl'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 items-center'>
            <div>
              <h2 className='text-3xl md:text-4xl font-bold mb-3'>🚀 MEGA SALE</h2>
              <p className='text-lg mb-2'>Get up to <span className='text-2xl font-bold'>50% OFF</span> on selected items!</p>
              <p className='text-sm opacity-90'>Use code: MEGASALE50 | Ends Soon!</p>
            </div>
            <div className='text-right hidden md:block'>
              <div className='text-6xl font-bold opacity-30'>💎</div>
            </div>
          </div>
        </div>
      </div>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Header */}
        <div className='mb-10'>
          <h1 className='text-4xl md:text-5xl font-bold text-slate-900 mb-3'>
            Discover Products
          </h1>
          <p className='text-gray-600 text-lg'>
            Browse through {displayProducts.length} amazing products
          </p>
        </div>

        {/* Main Content Grid - Left Sidebar (Filters Only) + Right (Products) */}
        <div className='grid grid-cols-1 lg:grid-cols-4 gap-8'>
          {/* Left Sidebar - Filters Only */}
          <div className='lg:col-span-1'>
            {/* Filters Section */}
            <ProductFilters
              onFilterChange={handleRatingChange}
              onCategoryChange={handleCategoryFilter}
              onPriceChange={handlePriceChange}
              onClearFilters={handleClearFilters}
            />
          </div>

          {/* Right Section - Products */}
          <div className='lg:col-span-3'>
            {/* Sort Control */}
            <div className='bg-white rounded-xl shadow-lg p-6 mb-8'>
              <div className='flex flex-col md:flex-row items-center justify-between gap-4'>
                {/* Results Count */}
                <div className='text-sm text-gray-600'>
                  Showing <span className='font-bold text-teal-600'>{displayProducts.length}</span> products
                </div>

                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className='px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 font-semibold'
                >
                  <option value='popularity'>Sort by: Popularity</option>
                  <option value='price-low'>Price: Low to High</option>
                  <option value='price-high'>Price: High to Low</option>
                  <option value='newest'>Newest First</option>
                  <option value='rating'>Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {displayProducts.length === 0 ? (
              <div className='text-center py-16 bg-white rounded-xl'>
                <div className='text-6xl mb-4'>🔍</div>
                <h3 className='text-2xl font-bold text-slate-900 mb-2'>No Products Found</h3>
                <p className='text-gray-600 mb-6'>Try adjusting your filters or search terms</p>
                <button
                  onClick={handleClearFilters}
                  className='inline-block bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-6 py-3 rounded-lg font-bold'
                >
                  View All Products
                </button>
              </div>
            ) : (
              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                {displayProducts.map((product) => (
                  <Link
                    key={product.id}
                    to={`/products/${product.id}`}
                    className='group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2'
                  >
                    {/* Image Container */}
                    <div className='relative h-48 bg-gradient-to-br from-slate-100 to-gray-200 overflow-hidden'>
                      <img
                        src={product.image || (product.images && product.images[0]) || 'https://via.placeholder.com/300x200?text=No+Image'}
                        alt={product.name}
                        className='w-full h-full object-cover group-hover:scale-110 transition duration-500'
                      />

                      {/* Stock Badge */}
                      {product.stock > 0 && product.stock <= 5 && (
                        <div className='absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold'>
                          Only {product.stock} left!
                        </div>
                      )}

                      {product.stock === 0 && (
                        <div className='absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center'>
                          <span className='text-white font-bold text-lg'>Out of Stock</span>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className='p-5'>
                      {/* Category Badge */}
                      <div className='mb-3'>
                        <span className='inline-block bg-teal-100 text-teal-700 text-xs font-bold px-3 py-1 rounded-full'>
                          {product.category}
                        </span>
                      </div>

                      {/* Product Name */}
                      <h3 className='font-bold text-slate-900 line-clamp-2 group-hover:text-teal-600 transition mb-2 text-lg'>
                        {product.name}
                      </h3>

                      {/* Rating */}
                      <div className='flex items-center space-x-2 mb-3'>
                        <div className='flex text-yellow-400'>
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={i < (product.rating || 4) ? '★' : '☆'}>
                              ★
                            </span>
                          ))}
                        </div>
                        <span className='text-xs text-gray-500'>(42 reviews)</span>
                      </div>

                      {/* Price */}
                      <div className='flex items-baseline space-x-2 mb-4'>
                        <span className='text-2xl font-bold text-transparent bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text'>
                          ${product.price.toFixed(2)}
                        </span>
                        <span className='text-sm text-gray-400 line-through'>
                          ${(product.price * 1.3).toFixed(2)}
                        </span>
                        <span className='text-xs text-red-600 font-bold'>-23%</span>
                      </div>

                      {/* Stock Status */}
                      <div className='mb-4'>
                        {product.stock > 0 ? (
                          <span className='inline-block bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full'>
                            ✓ In Stock
                          </span>
                        ) : (
                          <span className='inline-block bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full'>
                            Out of Stock
                          </span>
                        )}
                      </div>

                      {/* Add to Cart Button - Only for Customers */}
                      {role === 'user' || role === null ? (
                        <button
                          onClick={(e) => handleAddToCart(product, e)}
                          disabled={product.stock === 0}
                          className={`w-full py-3 rounded-lg font-bold flex items-center justify-center space-x-2 transition transform ${
                            addedProducts[product.id]
                              ? 'bg-green-500 text-white'
                              : product.stock === 0
                              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                              : 'bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white hover:scale-105 active:scale-95'
                          }`}
                        >
                          {addedProducts[product.id] ? (
                            <>
                              <span>✓ Added</span>
                            </>
                          ) : (
                            <>
                              <FiShoppingCart size={18} />
                              <span>Add to Cart</span>
                            </>
                          )}
                        </button>
                      ) : role === 'vendor' ? (
                        <div className='w-full py-3 rounded-lg font-bold flex items-center justify-center bg-orange-200 text-orange-700 text-sm'>
                          Vendors cannot purchase
                        </div>
                      ) : (
                        <div className='w-full py-3 rounded-lg font-bold flex items-center justify-center bg-red-200 text-red-700 text-sm'>
                          Admins cannot purchase
                        </div>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;