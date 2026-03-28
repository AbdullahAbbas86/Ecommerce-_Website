import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useVendorStore from '../../store/vendorStore';
import { formatPrice, formatDate } from '../../utils/helpers';
import { FiTrendingUp, FiPackage, FiDollarSign, FiStar } from 'react-icons/fi';

const VendorDashboard = () => {
  const { vendorProducts, vendorOrders, vendorStats, loading, fetchVendorProducts, fetchVendorOrders } = useVendorStore();

  useEffect(() => {
    fetchVendorProducts(1); // Demo vendor ID
    fetchVendorOrders(1);
  }, [fetchVendorProducts, fetchVendorOrders]);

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
                <p className='text-3xl font-bold text-teal-600'>{formatPrice(vendorStats.totalSales)}</p>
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
                <p className='text-gray-600 text-sm font-semibold mb-2'>Rating</p>
                <p className='text-3xl font-bold text-yellow-600'>{vendorStats.avgRating}/5.0</p>
              </div>
              <FiStar className='text-4xl text-yellow-600 opacity-20' />
            </div>
          </div>

          <div className='bg-white rounded-xl shadow-lg p-6'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-600 text-sm font-semibold mb-2'>Completion Rate</p>
                <p className='text-3xl font-bold text-green-600'>{vendorStats.completionRate}%</p>
              </div>
              <FiTrendingUp className='text-4xl text-green-600 opacity-20' />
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
              Add Product
            </Link>
          </div>

          {loading ? (
            <p className='text-gray-600'>Loading products...</p>
          ) : vendorProducts.length === 0 ? (
            <p className='text-gray-600'>No products yet. Add your first product!</p>
          ) : (
            <div className='overflow-x-auto'>
              <table className='w-full'>
                <thead>
                  <tr className='border-b-2 border-gray-200'>
                    <th className='text-left py-3 px-4 font-semibold text-gray-700'>Product Name</th>
                    <th className='text-left py-3 px-4 font-semibold text-gray-700'>Price</th>
                    <th className='text-left py-3 px-4 font-semibold text-gray-700'>Stock</th>
                    <th className='text-left py-3 px-4 font-semibold text-gray-700'>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {vendorProducts.map((product) => (
                    <tr key={product.id} className='border-b border-gray-200 hover:bg-gray-50'>
                      <td className='py-3 px-4'>{product.name}</td>
                      <td className='py-3 px-4'>{formatPrice(product.price)}</td>
                      <td className='py-3 px-4'>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          product.stock > 10 ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                        }`}>
                          {product.stock} units
                        </span>
                      </td>
                      <td className='py-3 px-4'>
                        <button className='text-teal-600 hover:text-teal-800 font-semibold'>Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
                  {vendorOrders.map((order) => (
                    <tr key={order.id} className='border-b border-gray-200 hover:bg-gray-50'>
                      <td className='py-3 px-4 font-semibold'>{order.id}</td>
                      <td className='py-3 px-4'>Customer {order.customerId}</td>
                      <td className='py-3 px-4'>{formatPrice(order.total)}</td>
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
