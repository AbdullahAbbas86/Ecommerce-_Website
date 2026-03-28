import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useOrderStore } from '../../store/orderStore';
import { useNavigate } from 'react-router-dom';

const ManageOrders = () => {
  const { isAuthenticated, isRole } = useAuthStore();
  const { orders, fetchAllOrders, updateOrderStatus } = useOrderStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newStatus, setNewStatus] = useState('');

  useEffect(() => {
    if (!isAuthenticated || !isRole('admin')) {
      navigate('/login');
      return;
    }

    const load = async () => {
      await fetchAllOrders();
      setLoading(false);
    };
    load();
  }, [isAuthenticated, isRole, navigate, fetchAllOrders]);

  const handleUpdateStatus = async () => {
    if (!selectedOrder || !newStatus) return;
    
    await updateOrderStatus(selectedOrder.id, newStatus);
    setSelectedOrder(null);
    setNewStatus('');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'shipped':
        return 'bg-orange-100 text-orange-800';
      case 'in_transit':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return <div className='text-center py-12'>Loading...</div>;
  }

  return (
    <div className='max-w-7xl mx-auto px-4 py-12'>
      <h1 className='text-4xl font-bold mb-8'>Manage Orders</h1>

      <div className='bg-white rounded-lg shadow-md overflow-hidden'>
        <table className='w-full'>
          <thead className='bg-gray-100 border-b'>
            <tr>
              <th className='px-6 py-3 text-left'>Order ID</th>
              <th className='px-6 py-3 text-left'>Date</th>
              <th className='px-6 py-3 text-left'>Customer</th>
              <th className='px-6 py-3 text-left'>Amount</th>
              <th className='px-6 py-3 text-left'>Items</th>
              <th className='px-6 py-3 text-left'>Status</th>
              <th className='px-6 py-3 text-left'>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id} className='border-b hover:bg-gray-50'>
                <td className='px-6 py-4 font-semibold'>{order.id}</td>
                <td className='px-6 py-4'>{order.date}</td>
                <td className='px-6 py-4'>{order.userId}</td>
                <td className='px-6 py-4 font-semibold'>${order.total.toFixed(2)}</td>
                <td className='px-6 py-4'>{order.items.length} items</td>
                <td className='px-6 py-4'>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className='px-6 py-4'>
                  <button
                    onClick={() => {
                      setSelectedOrder(order);
                      setNewStatus(order.status);
                    }}
                    className='text-blue-600 hover:underline'
                  >
                    Update
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {orders.length === 0 && (
          <div className='text-center py-8 text-gray-600'>No orders found</div>
        )}
      </div>

      {/* Status Update Modal */}
      {selectedOrder && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white rounded-lg p-8 max-w-md w-full'>
            <h2 className='text-xl font-bold mb-4'>Update Order Status</h2>
            <p className='text-gray-600 mb-4'>Order: {selectedOrder.id}</p>

            <div className='mb-4'>
              <label className='block font-semibold mb-2'>New Status</label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600'
              >
                <option value='confirmed'>Confirmed</option>
                <option value='processing'>Processing</option>
                <option value='shipped'>Shipped</option>
                <option value='in_transit'>In Transit</option>
                <option value='delivered'>Delivered</option>
                <option value='cancelled'>Cancelled</option>
              </select>
            </div>

            <div className='flex gap-3'>
              <button
                onClick={handleUpdateStatus}
                className='flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700'
              >
                Update
              </button>
              <button
                onClick={() => setSelectedOrder(null)}
                className='flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400'
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageOrders;
