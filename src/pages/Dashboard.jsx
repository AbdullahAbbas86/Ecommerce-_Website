import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user, isAuthenticated } = useAuthStore();
  const [orders] = useState([
    { id: 1, date: '2024-03-20', total: 129.99, status: 'Delivered', items: 3 },
    { id: 2, date: '2024-03-15', total: 89.99, status: 'In Transit', items: 2 },
    { id: 3, date: '2024-03-10', total: 199.99, status: 'Processing', items: 5 },
  ]);

  if (!isAuthenticated) {
    return (
      <div className='max-w-7xl mx-auto px-4 py-16 text-center'>
        <h1 className='text-3xl font-bold mb-4'>Please Login</h1>
        <p className='mb-6'>You need to be logged in to view your dashboard.</p>
        <Link
          to='/login'
          className='bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700'
        >
          Go to Login
        </Link>
      </div>
    );
  }

  return (
    <div className='max-w-7xl mx-auto px-4 py-16'>
      <h1 className='text-4xl font-bold mb-8'>My Dashboard</h1>

      {/* User Profile Section */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-8'>
        {/* Profile Card */}
        <div className='bg-white rounded-lg shadow-md p-6'>
          <h2 className='text-xl font-bold mb-4'>Profile</h2>
          <div className='space-y-3'>
            <div>
              <p className='text-gray-600 text-sm'>Name</p>
              <p className='font-semibold'>{user?.name || 'User'}</p>
            </div>
            <div>
              <p className='text-gray-600 text-sm'>Email</p>
              <p className='font-semibold'>{user?.email || 'email@example.com'}</p>
            </div>
            <div>
              <p className='text-gray-600 text-sm'>Member Since</p>
              <p className='font-semibold'>March 2024</p>
            </div>
          </div>
          <button className='w-full mt-4 bg-blue-600 text-white py-2 rounded hover:bg-blue-700'>
            Edit Profile
          </button>
        </div>

        {/* Stats */}
        <div className='bg-white rounded-lg shadow-md p-6'>
          <h2 className='text-xl font-bold mb-4'>Statistics</h2>
          <div className='space-y-3'>
            <div>
              <p className='text-gray-600 text-sm'>Total Orders</p>
              <p className='text-3xl font-bold text-blue-600'>3</p>
            </div>
            <div>
              <p className='text-gray-600 text-sm'>Total Spent</p>
              <p className='text-3xl font-bold text-green-600'>$419.97</p>
            </div>
            <div>
              <p className='text-gray-600 text-sm'>Loyalty Points</p>
              <p className='text-3xl font-bold text-purple-600'>420</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className='bg-white rounded-lg shadow-md p-6'>
          <h2 className='text-xl font-bold mb-4'>Quick Actions</h2>
          <div className='space-y-2'>
            <Link
              to='/products'
              className='block bg-blue-600 text-white py-2 rounded hover:bg-blue-700 text-center'
            >
              Continue Shopping
            </Link>
            <button className='w-full bg-gray-200 text-gray-800 py-2 rounded hover:bg-gray-300'>
              Saved Addresses
            </button>
            <button className='w-full bg-gray-200 text-gray-800 py-2 rounded hover:bg-gray-300'>
              Saved Cards
            </button>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className='bg-white rounded-lg shadow-md p-6'>
        <h2 className='text-2xl font-bold mb-6'>Recent Orders</h2>
        
        {orders.length === 0 ? (
          <p className='text-gray-600'>You haven\'t placed any orders yet.</p>
        ) : (
          <div className='overflow-x-auto'>
            <table className='w-full'>
              <thead className='border-b-2'>
                <tr>
                  <th className='text-left py-3'>Order ID</th>
                  <th className='text-left py-3'>Date</th>
                  <th className='text-left py-3'>Items</th>
                  <th className='text-left py-3'>Total</th>
                  <th className='text-left py-3'>Status</th>
                  <th className='text-left py-3'>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className='border-b'>
                    <td className='py-4 font-semibold'>#{order.id}</td>
                    <td className='py-4'>{order.date}</td>
                    <td className='py-4'>{order.items} items</td>
                    <td className='py-4 font-semibold'>${order.total}</td>
                    <td className='py-4'>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        order.status === 'Delivered'
                          ? 'bg-green-200 text-green-800'
                          : order.status === 'In Transit'
                          ? 'bg-blue-200 text-blue-800'
                          : 'bg-yellow-200 text-yellow-800'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className='py-4'>
                      <button className='text-blue-600 hover:underline'>View Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Wishlist Section */}
      <div className='bg-white rounded-lg shadow-md p-6 mt-8'>
        <h2 className='text-2xl font-bold mb-6'>My Wishlist</h2>
        <p className='text-gray-600'>You don\'t have any items in your wishlist yet.</p>
        <Link
          to='/products'
          className='text-blue-600 hover:underline mt-4 inline-block'
        >
          Browse Products ➜
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
