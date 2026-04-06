import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import useVendorStore from '../../store/vendorStore';
import { useVendorProductStore } from '../../store/vendorProductStore';
import { formatPrice, formatDate } from '../../utils/helpers';
import { FiTrendingUp, FiPackage, FiDollarSign, FiStar, FiEdit2, FiTrash2 } from 'react-icons/fi';

const VendorDashboard = () => {
  const { isAuthenticated, isRole, user, vendorId } = useAuthStore();
  const navigate = useNavigate();
  const { vendorOrders, vendorStats, loading, fetchVendorOrders } = useVendorStore();
  const { getProductsByVendorId, deleteProduct, getCategories, getProductsByCategory } = useVendorProductStore();
  const [vendorProducts, setVendorProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [expandedCategory, setExpandedCategory] = useState(null);

  useEffect(() => {
    if (!isAuthenticated || !isRole('vendor')) {
      navigate('/login');
      return;
    }

    fetchVendorOrders(1);
    
    // Get products for current vendor using vendorId
    const products = vendorId ? getProductsByVendorId(vendorId) : [];
    const cats = getCategories();
    setVendorProducts(products);
    setCategories(cats);

    if (products.length > 0 && cats.length > 0) {
      setExpandedCategory(cats[0].name);
    }
  }, [fetchVendorOrders, vendorId, getProductsByVendorId, getCategories]);

  const handleDeleteProduct = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(productId);
      // Refresh vendor products
      const products = vendorId ? getProductsByVendorId(vendorId) : [];
      setVendorProducts(products);
    }
  };

  const totalRevenue = vendorProducts.reduce((sum, p) => sum + (p.price * (Math.random() * 5)), 0);
  const totalProductsSold = vendorProducts.reduce((sum, p) => sum + Math.floor(Math.random() * 10), 0);

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 py-12'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <h1 className='text-4xl font-bold text-slate-900 mb-8'>Vendor Dashboard</h1>

        {/* Stats Section */}
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-8'>
          <div className='bg-white rounded-xl shadow-lg p-6'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-600 text-sm font-semibold mb-2'>Total Sales</p>
                <p className='text-3xl font-bold text-teal-600'>${totalRevenue.toFixed(2)}</p>
              </div>
              <FiDollarSign className='text-4xl text-teal-600 opacity-20' />
            </div>
          </div>

          <div className='bg-white rounded-xl shadow-lg p-6'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-600 text-sm font-semibold mb-2'>Total Orders</p>
                <p className='text-3xl font-bold text-blue-600'>{vendorStats.totalOrders}</p>
              </div>
              <FiPackage className='text-4xl text-blue-600 opacity-20' />
            </div>
          </div>

          <div className='bg-white rounded-xl shadow-lg p-6'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-600 text-sm font-semibold mb-2'>Products Listed</p>
                <p className='text-3xl font-bold text-purple-600'>{vendorProducts.length}</p>
              </div>
              <FiPackage className='text-4xl text-purple-600 opacity-20' />
            </div>
          </div>

          <div className='bg-white rounded-xl shadow-lg p-6'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-600 text-sm font-semibold mb-2'>Rating</p>
                <p className='text-3xl font-bold text-yellow-600'>{vendorStats.avgRating}/5.0</p>
              </div>
              <FiStar className='text-4xl text-yellow-600 opacity-20' />
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div className='bg-white rounded-xl shadow-lg p-8 mb-8'>
          <div className='flex justify-between items-center mb-6'>
            <h2 className='text-2xl font-bold text-slate-900'>My Products ({vendorProducts.length})</h2>
            <Link
              to='/vendor/products/add'
              className='bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-lg font-semibold transition'
            >
              + Add Product
            </Link>
          </div>

          {loading ? (
            <p className='text-gray-600'>Loading products...</p>
          ) : vendorProducts.length === 0 ? (
            <div className='text-center py-12'>
              <p className='text-gray-600 mb-4'>No products listed yet.</p>
              <Link
                to='/vendor/products/add'
                className='inline-block bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold transition'
              >
                List Your First Product
              </Link>
            </div>
          ) : (
            <div className='space-y-6'>
              {categories.map((category) => {
                const categoryProducts = vendorProducts.filter(p => p.category === category.name);
                if (categoryProducts.length === 0) return null;

                return (
                  <div key={category.name} className='border-2 border-gray-200 rounded-lg overflow-hidden'>
                    {/* Category Header */}
                    <button
                      onClick={() => setExpandedCategory(expandedCategory === category.name ? null : category.name)}
                      className='w-full px-6 py-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white flex items-center justify-between hover:from-slate-800 hover:to-slate-700 transition'
                    >
                      <div>
                        <h3 className='text-lg font-bold'>{category.name}</h3>
                        <p className='text-sm text-gray-300'>{categoryProducts.length} products</p>
                      </div>
                      <span className={`transition-transform ${expandedCategory === category.name ? 'rotate-180' : ''}`}>
                        ▼
                      </span>
                    </button>

                    {/* Products List */}
                    {expandedCategory === category.name && (
                      <div className='overflow-x-auto'>
                        <table className='w-full'>
                          <thead>
                            <tr className='border-b-2 border-gray-200 bg-gray-50'>
                              <th className='text-left py-3 px-4 font-semibold text-gray-700'>Product Name</th>
                              <th className='text-left py-3 px-4 font-semibold text-gray-700'>Subcategory</th>
                              <th className='text-left py-3 px-4 font-semibold text-gray-700'>Price</th>
                              <th className='text-left py-3 px-4 font-semibold text-gray-700'>Stock</th>
                              <th className='text-left py-3 px-4 font-semibold text-gray-700'>Listed Date</th>
                              <th className='text-center py-3 px-4 font-semibold text-gray-700'>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {categoryProducts.map((product) => (
                              <tr key={product.id} className='border-b border-gray-200 hover:bg-gray-50 transition'>
                                <td className='py-3 px-4 font-semibold text-slate-900'>{product.name}</td>
                                <td className='py-3 px-4 text-gray-600'>{product.subcategory || 'N/A'}</td>
                                <td className='py-3 px-4 font-bold text-teal-600'>${product.price.toFixed(2)}</td>
                                <td className='py-3 px-4'>
                                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                    product.stock > 10 ? 'bg-green-100 text-green-800' : product.stock > 0 ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'
                                  }`}>
                                    {product.stock} units
                                  </span>
                                </td>
                                <td className='py-3 px-4 text-gray-600 text-sm'>
                                  {new Date(product.createdAt).toLocaleDateString()}
                                </td>
                                <td className='py-3 px-4'>
                                  <div className='flex justify-center gap-2'>
                                    <button className='p-2 text-blue-600 hover:bg-blue-50 rounded transition' title='Edit'>
                                      <FiEdit2 size={18} />
                                    </button>
                                    <button 
                                      onClick={() => handleDeleteProduct(product.id)}
                                      className='p-2 text-red-600 hover:bg-red-50 rounded transition' title='Delete'>
                                      <FiTrash2 size={18} />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Orders */}
        <div className='bg-white rounded-xl shadow-lg p-8'>
          <h2 className='text-2xl font-bold text-slate-900 mb-6'>Recent Orders</h2>

          {loading ? (
            <p className='text-gray-600'>Loading orders...</p>
          ) : vendorOrders.length === 0 ? (
            <p className='text-gray-600'>No orders yet.</p>
          ) : (
            <div className='overflow-x-auto'>
              <table className='w-full'>
                <thead>
                  <tr className='border-b-2 border-gray-200'>
                    <th className='text-left py-3 px-4 font-semibold text-gray-700'>Order ID</th>
                    <th className='text-left py-3 px-4 font-semibold text-gray-700'>Customer</th>
                    <th className='text-left py-3 px-4 font-semibold text-gray-700'>Amount</th>
                    <th className='text-left py-3 px-4 font-semibold text-gray-700'>Status</th>
                    <th className='text-left py-3 px-4 font-semibold text-gray-700'>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {vendorOrders.slice(0, 5).map((order) => (
                    <tr key={order.id} className='border-b border-gray-200 hover:bg-gray-50'>
                      <td className='py-3 px-4 font-semibold'>{order.id}</td>
                      <td className='py-3 px-4'>Customer {order.customerId}</td>
                      <td className='py-3 px-4 font-bold text-teal-600'>${order.total.toFixed(2)}</td>
                      <td className='py-3 px-4'>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          order.status === 'delivered' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className='py-3 px-4'>{formatDate(order.date)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;
