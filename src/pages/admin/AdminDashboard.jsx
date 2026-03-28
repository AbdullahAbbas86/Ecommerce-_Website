import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useOrderStore } from '../../store/orderStore';
import { Link, useNavigate } from 'react-router-dom';
import { FiBarChart, FiPackage, FiUser, FiTrendingUp } from 'react-icons/fi';

const AdminDashboard = () => {
  const { isAuthenticated, isRole } = useAuthStore();
  const { orderStats, fetchOrderStats } = useOrderStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated || !isRole('admin')) {
      navigate('/login');
      return;
    }

    const loadStats = async () => {
      await fetchOrderStats();
      setLoading(false);
    };
    loadStats();
  }, [isAuthenticated, isRole, navigate, fetchOrderStats]);

  if (loading) {
    return <div className='text-center py-12'>Loading...</div>;
  }

  return (
    <div className='min-h-screen bg-gray-100'>
      {/* Sidebar */}
      <div className='hidden md:flex fixed left-0 top-0 h-screen w-64 bg-gray-900 text-white flex-col p-6'>
        <h1 className='text-2xl font-bold mb-8'>Admin Panel</h1>
        <nav className='space-y-4 flex-1'>
          <Link to='/admin' className='block px-4 py-2 bg-blue-600 rounded'>Dashboard</Link>
          <Link to='/admin/products' className='block px-4 py-2 hover:bg-gray-700 rounded'>Manage Products</Link>
          <Link to='/admin/orders' className='block px-4 py-2 hover:bg-gray-700 rounded'>Manage Orders</Link>
          <Link to='/admin/vendors' className='block px-4 py-2 hover:bg-gray-700 rounded'>Manage Vendors</Link>
          <Link to='/admin/users' className='block px-4 py-2 hover:bg-gray-700 rounded'>Manage Users</Link>
        </nav>
      </div>

      {/* Main Content */}
      <div className='md:ml-64 p-8'>
        <h1 className='text-4xl font-bold mb-8'>Dashboard</h1>

        {/* Stats Cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
          <div className='bg-white p-6 rounded-lg shadow-md'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-600 text-sm'>Total Orders</p>
                <p className='text-4xl font-bold'>{orderStats?.totalOrders || 0}</p>
              </div>
              <FiPackage className='text-4xl text-blue-600' />
            </div>
          </div>

          <div className='bg-white p-6 rounded-lg shadow-md'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-600 text-sm'>Total Revenue</p>
                <p className='text-4xl font-bold'>${(orderStats?.totalRevenue || 0).toFixed(2)}</p>
              </div>
              <FiTrendingUp className='text-4xl text-green-600' />
            </div>
          </div>

          <div className='bg-white p-6 rounded-lg shadow-md'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-600 text-sm'>Completed</p>
                <p className='text-4xl font-bold'>{orderStats?.completed || 0}</p>
              </div>
              <FiBarChart className='text-4xl text-orange-600' />
            </div>
          </div>

          <div className='bg-white p-6 rounded-lg shadow-md'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-600 text-sm'>Pending</p>
                <p className='text-4xl font-bold text-red-600'>{orderStats?.pending || 0}</p>
              </div>
              <FiUser className='text-4xl text-purple-600' />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div className='bg-white p-6 rounded-lg shadow-md'>
            <h2 className='text-xl font-bold mb-4'>Quick Actions</h2>
            <div className='space-y-2'>
              <Link to='/admin/products' className='block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-center'>
                Add New Product
              </Link>
              <Link to='/admin/vendors' className='block px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-center'>
                Manage Vendors
              </Link>
              <Link to='/admin/orders' className='block px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 text-center'>
                View All Orders
              </Link>
            </div>
          </div>

          <div className='bg-white p-6 rounded-lg shadow-md'>
            <h2 className='text-xl font-bold mb-4'>System Status</h2>
            <div className='space-y-3'>
              <div className='flex justify-between'>
                <span className='text-gray-700'>Database</span>
                <span className='text-green-600 font-semibold'>✓ Connected</span>
              </div>
              <div className='flex justify-between'>
                <span className='text-gray-700'>Payment Gateway</span>
                <span className='text-green-600 font-semibold'>✓ Active</span>
              </div>
              <div className='flex justify-between'>
                <span className='text-gray-700'>Email Service</span>
                <span className='text-green-600 font-semibold'>✓ Running</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
