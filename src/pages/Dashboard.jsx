import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { Link, useNavigate } from 'react-router-dom';
import { FiX, FiEdit2, FiCreditCard, FiMapPin } from 'react-icons/fi';

const Dashboard = () => {
  const { user, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [orders] = useState([
    { id: 1, date: '2024-03-20', total: 129.99, status: 'Delivered', items: 3 },
    { id: 2, date: '2024-03-15', total: 89.99, status: 'In Transit', items: 2 },
    { id: 3, date: '2024-03-10', total: 199.99, status: 'Processing', items: 5 },
  ]);
  
  const [savedAddresses] = useState([
    { id: 1, type: 'Home', address: '123 Main St, New York, NY 10001', isDefault: true },
    { id: 2, type: 'Work', address: '456 Office Blvd, New York, NY 10002', isDefault: false },
  ]);
  
  const [savedCards] = useState([
    { id: 1, type: 'Visa', last4: '4242', expiryMonth: 12, expiryYear: 2025, isDefault: true },
    { id: 2, type: 'Mastercard', last4: '5555', expiryMonth: 8, expiryYear: 2026, isDefault: false },
  ]);

  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showAddresses, setShowAddresses] = useState(false);
  const [showCards, setShowCards] = useState(false);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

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
          <button 
            onClick={() => setShowEditProfile(true)}
            className='w-full mt-4 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-semibold'
          >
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
              className='block bg-blue-600 text-white py-2 rounded hover:bg-blue-700 text-center font-semibold'
            >
              Continue Shopping
            </Link>
            <button 
              onClick={() => setShowAddresses(true)}
              className='w-full bg-gray-200 text-gray-800 py-2 rounded hover:bg-gray-300 font-semibold'
            >
              Saved Addresses
            </button>
            <button 
              onClick={() => setShowCards(true)}
              className='w-full bg-gray-200 text-gray-800 py-2 rounded hover:bg-gray-300 font-semibold'
            >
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
                      <button 
                        onClick={() => {
                          setSelectedOrder(order);
                          setShowOrderDetails(true);
                        }}
                        className='text-blue-600 hover:underline font-semibold'
                      >
                        View Details
                      </button>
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

      {/* Edit Profile Modal */}
      {showEditProfile && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white rounded-lg shadow-2xl p-8 max-w-md w-full mx-4'>
            <div className='flex justify-between items-center mb-6'>
              <h2 className='text-2xl font-bold text-slate-900'>Edit Profile</h2>
              <button onClick={() => setShowEditProfile(false)} className='p-1'>
                <FiX size={24} className='text-gray-500' />
              </button>
            </div>

            <div className='space-y-4'>
              <div>
                <label className='block text-sm font-semibold text-slate-900 mb-2'>Name</label>
                <input 
                  type='text' 
                  defaultValue={user?.name} 
                  className='w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500'
                />
              </div>
              <div>
                <label className='block text-sm font-semibold text-slate-900 mb-2'>Email</label>
                <input 
                  type='email' 
                  defaultValue={user?.email} 
                  className='w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500'
                />
              </div>
              <div>
                <label className='block text-sm font-semibold text-slate-900 mb-2'>Phone</label>
                <input 
                  type='tel' 
                  placeholder='+1 (555) 000-0000'
                  className='w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500'
                />
              </div>
            </div>

            <div className='flex gap-3 mt-6'>
              <button 
                onClick={() => setShowEditProfile(false)}
                className='flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold'
              >
                Save Changes
              </button>
              <button 
                onClick={() => setShowEditProfile(false)}
                className='flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition font-semibold'
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Saved Addresses Modal */}
      {showAddresses && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white rounded-lg shadow-2xl p-8 max-w-md w-full mx-4 max-h-96 overflow-y-auto'>
            <div className='flex justify-between items-center mb-6'>
              <h2 className='text-2xl font-bold text-slate-900'>Saved Addresses</h2>
              <button onClick={() => setShowAddresses(false)} className='p-1'>
                <FiX size={24} className='text-gray-500' />
              </button>
            </div>

            <div className='space-y-4'>
              {savedAddresses.map(addr => (
                <div key={addr.id} className='border-2 border-gray-200 rounded-lg p-4'>
                  <div className='flex items-start justify-between'>
                    <div>
                      <p className='font-semibold text-slate-900 flex items-center gap-2'>
                        <FiMapPin size={18} className='text-blue-600' /> {addr.type}
                      </p>
                      <p className='text-gray-600 text-sm mt-2'>{addr.address}</p>
                      {addr.isDefault && (
                        <span className='inline-block mt-2 bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-1 rounded'>
                          Default
                        </span>
                      )}
                    </div>
                    <button className='text-blue-600 hover:text-blue-700'>
                      <FiEdit2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
              <button className='w-full mt-4 px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition font-semibold'>
                + Add New Address
              </button>
            </div>

            <button 
              onClick={() => setShowAddresses(false)}
              className='w-full mt-6 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition font-semibold'
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Saved Cards Modal */}
      {showCards && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white rounded-lg shadow-2xl p-8 max-w-md w-full mx-4 max-h-96 overflow-y-auto'>
            <div className='flex justify-between items-center mb-6'>
              <h2 className='text-2xl font-bold text-slate-900'>Saved Cards</h2>
              <button onClick={() => setShowCards(false)} className='p-1'>
                <FiX size={24} className='text-gray-500' />
              </button>
            </div>

            <div className='space-y-4'>
              {savedCards.map(card => (
                <div key={card.id} className='border-2 border-gray-200 rounded-lg p-4 bg-gradient-to-r from-blue-50 to-blue-100'>
                  <div className='flex items-start justify-between'>
                    <div>
                      <p className='font-semibold text-slate-900 flex items-center gap-2'>
                        <FiCreditCard size={18} className='text-blue-600' /> {card.type}
                      </p>
                      <p className='text-gray-600 text-sm mt-2'>•••• •••• •••• {card.last4}</p>
                      <p className='text-gray-600 text-sm'>Expires: {card.expiryMonth}/{card.expiryYear}</p>
                      {card.isDefault && (
                        <span className='inline-block mt-2 bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-1 rounded'>
                          Default
                        </span>
                      )}
                    </div>
                    <button className='text-blue-600 hover:text-blue-700'>
                      <FiEdit2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
              <button className='w-full mt-4 px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition font-semibold'>
                + Add New Card
              </button>
            </div>

            <button 
              onClick={() => setShowCards(false)}
              className='w-full mt-6 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition font-semibold'
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Order Details Modal */}
      {showOrderDetails && selectedOrder && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white rounded-lg shadow-2xl p-8 max-w-md w-full mx-4'>
            <div className='flex justify-between items-center mb-6'>
              <h2 className='text-2xl font-bold text-slate-900'>Order Details</h2>
              <button onClick={() => setShowOrderDetails(false)} className='p-1'>
                <FiX size={24} className='text-gray-500' />
              </button>
            </div>

            <div className='space-y-4'>
              <div className='border-b pb-4'>
                <p className='text-gray-600 text-sm'>Order ID</p>
                <p className='font-bold text-lg'>#{selectedOrder.id}</p>
              </div>

              <div className='border-b pb-4'>
                <p className='text-gray-600 text-sm'>Date</p>
                <p className='font-semibold'>{selectedOrder.date}</p>
              </div>

              <div className='border-b pb-4'>
                <p className='text-gray-600 text-sm'>Items</p>
                <p className='font-semibold'>{selectedOrder.items} items</p>
              </div>

              <div className='border-b pb-4'>
                <p className='text-gray-600 text-sm'>Total Amount</p>
                <p className='font-bold text-lg text-green-600'>${selectedOrder.total}</p>
              </div>

              <div className='bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg'>
                <p className='text-gray-600 text-sm mb-2'>Status</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                  selectedOrder.status === 'Delivered'
                    ? 'bg-green-200 text-green-800'
                    : selectedOrder.status === 'In Transit'
                    ? 'bg-blue-200 text-blue-800'
                    : 'bg-yellow-200 text-yellow-800'
                }`}>
                  {selectedOrder.status}
                </span>
              </div>
            </div>

            <div className='flex gap-3 mt-6'>
              <button 
                onClick={() => setShowOrderDetails(false)}
                className='flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold'
              >
                Track Order
              </button>
              <button 
                onClick={() => setShowOrderDetails(false)}
                className='flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition font-semibold'
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
