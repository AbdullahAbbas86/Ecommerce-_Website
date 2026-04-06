import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useOrderStore } from '../../store/orderStore';
import { Link, useNavigate } from 'react-router-dom';
import { FiBarChart, FiPackage, FiUser, FiTrendingUp, FiCheck, FiX, FiTrash2, FiEye, FiActivity, FiLock } from 'react-icons/fi';

const AdminDashboard = () => {
  const { isAuthenticated, isRole } = useAuthStore();
  const { orderStats, fetchOrderStats } = useOrderStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);

  // Mock users data
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'customer', status: 'active', joinDate: '2024-01-15', totalOrders: 5, spent: 250 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'customer', status: 'active', joinDate: '2024-02-20', totalOrders: 8, spent: 450 },
    { id: 3, name: 'Bob Wilson', email: 'bob@example.com', role: 'vendor', status: 'blocked', joinDate: '2023-12-10', totalOrders: 0, spent: 0 },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'customer', status: 'active', joinDate: '2024-03-05', totalOrders: 3, spent: 150 },
    { id: 5, name: 'Mike Johnson', email: 'mike@example.com', role: 'customer', status: 'active', joinDate: '2024-01-20', totalOrders: 12, spent: 720 },
  ]);

  // Mock activity logs
  const [activityLogs] = useState([
    { id: 1, user: 'John Doe', action: 'Placed Order', details: 'Order #1001', timestamp: '2024-04-06 10:30 AM', type: 'order' },
    { id: 2, user: 'Admin', action: 'Blocked User', details: 'Bob Wilson blocked', timestamp: '2024-04-06 09:15 AM', type: 'admin' },
    { id: 3, user: 'Jane Smith', action: 'Updated Profile', details: 'Address changed', timestamp: '2024-04-06 08:45 AM', type: 'profile' },
    { id: 4, user: 'Mike Johnson', action: 'Made Payment', details: 'Payment of $200', timestamp: '2024-04-06 07:20 AM', type: 'payment' },
    { id: 5, user: 'Alice Brown', action: 'Added Product Review', details: 'Wireless Headphones', timestamp: '2024-04-05 11:10 PM', type: 'review' },
  ]);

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

  const handleBlockUser = (userId) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status: u.status === 'blocked' ? 'active' : 'blocked' } : u));
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      setUsers(users.filter(u => u.id !== userId));
    }
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
    setShowUserModal(true);
  };

  if (loading) {
    return <div className='text-center py-12'>Loading...</div>;
  }

  const totalActiveUsers = users.filter(u => u.status === 'active').length;
  const totalBlockedUsers = users.filter(u => u.status === 'blocked').length;
  const totalRevenue = users.reduce((sum, u) => sum + u.spent, 0);

  return (
    <div className='min-h-screen bg-gray-100'>
      {/* Sidebar */}
      <div className='hidden md:flex fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white flex-col p-6'>
        <h1 className='text-2xl font-bold mb-8 text-teal-400'>Admin Panel</h1>
        <nav className='space-y-4 flex-1'>
          <button onClick={() => setActiveTab('overview')} className={`w-full text-left px-4 py-2 rounded transition ${activeTab === 'overview' ? 'bg-teal-600' : 'hover:bg-slate-700'}`}>
            📊 Dashboard
          </button>
          <button onClick={() => setActiveTab('users')} className={`w-full text-left px-4 py-2 rounded transition ${activeTab === 'users' ? 'bg-teal-600' : 'hover:bg-slate-700'}`}>
            👥 User Management
          </button>
          <button onClick={() => setActiveTab('activity')} className={`w-full text-left px-4 py-2 rounded transition ${activeTab === 'activity' ? 'bg-teal-600' : 'hover:bg-slate-700'}`}>
            📝 Activity Logs
          </button>
          <Link to='/admin/products' className='block px-4 py-2 rounded hover:bg-slate-700 transition'>
            📦 Products
          </Link>
          <Link to='/admin/orders' className='block px-4 py-2 rounded hover:bg-slate-700 transition'>
            🛒 Orders
          </Link>
          <Link to='/admin/vendors' className='block px-4 py-2 rounded hover:bg-slate-700 transition'>
            🏪 Vendors
          </Link>
        </nav>
      </div>

      {/* Main Content */}
      <div className='md:ml-64 p-8'>
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <>
            <h1 className='text-4xl font-bold mb-8 text-slate-900'>Dashboard Overview</h1>

            {/* Stats Cards */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8'>
              <div className='bg-white p-6 rounded-lg shadow-lg border-l-4 border-blue-500'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-gray-600 text-sm font-semibold'>Total Users</p>
                    <p className='text-3xl font-bold text-blue-600'>{users.length}</p>
                  </div>
                  <FiUser className='text-4xl text-blue-500 opacity-20' />
                </div>
              </div>

              <div className='bg-white p-6 rounded-lg shadow-lg border-l-4 border-green-500'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-gray-600 text-sm font-semibold'>Active Users</p>
                    <p className='text-3xl font-bold text-green-600'>{totalActiveUsers}</p>
                  </div>
                  <FiCheck className='text-4xl text-green-500 opacity-20' />
                </div>
              </div>

              <div className='bg-white p-6 rounded-lg shadow-lg border-l-4 border-red-500'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-gray-600 text-sm font-semibold'>Blocked Users</p>
                    <p className='text-3xl font-bold text-red-600'>{totalBlockedUsers}</p>
                  </div>
                  <FiLock className='text-4xl text-red-500 opacity-20' />
                </div>
              </div>

              <div className='bg-white p-6 rounded-lg shadow-lg border-l-4 border-purple-500'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-gray-600 text-sm font-semibold'>Total Orders</p>
                    <p className='text-3xl font-bold text-purple-600'>{orderStats?.totalOrders || 0}</p>
                  </div>
                  <FiPackage className='text-4xl text-purple-500 opacity-20' />
                </div>
              </div>

              <div className='bg-white p-6 rounded-lg shadow-lg border-l-4 border-orange-500'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-gray-600 text-sm font-semibold'>Total Revenue</p>
                    <p className='text-3xl font-bold text-orange-600'>${totalRevenue}</p>
                  </div>
                  <FiTrendingUp className='text-4xl text-orange-500 opacity-20' />
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
              <div className='bg-white p-6 rounded-lg shadow-lg'>
                <h2 className='text-xl font-bold mb-4 text-slate-900'>System Status</h2>
                <div className='space-y-3'>
                  <div className='flex justify-between items-center'>
                    <span className='text-gray-700'>Database</span>
                    <span className='text-green-600 font-semibold flex items-center'><FiCheck className='mr-1' /> Connected</span>
                  </div>
                  <div className='flex justify-between items-center'>
                    <span className='text-gray-700'>Payment Gateway</span>
                    <span className='text-green-600 font-semibold flex items-center'><FiCheck className='mr-1' /> Active</span>
                  </div>
                  <div className='flex justify-between items-center'>
                    <span className='text-gray-700'>Email Service</span>
                    <span className='text-green-600 font-semibold flex items-center'><FiCheck className='mr-1' /> Running</span>
                  </div>
                </div>
              </div>

              <div className='bg-white p-6 rounded-lg shadow-lg'>
                <h2 className='text-xl font-bold mb-4 text-slate-900'>Order Status</h2>
                <div className='space-y-3'>
                  <div className='flex justify-between'>
                    <span>Completed</span>
                    <span className='font-bold text-green-600'>{orderStats?.completed || 0}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span>Pending</span>
                    <span className='font-bold text-orange-600'>{orderStats?.pending || 0}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span>Failed</span>
                    <span className='font-bold text-red-600'>0</span>
                  </div>
                </div>
              </div>

              <div className='bg-white p-6 rounded-lg shadow-lg'>
                <h2 className='text-xl font-bold mb-4 text-slate-900'>Quick Links</h2>
                <div className='space-y-2'>
                  <Link to='/admin/products' className='block px-3 py-2 bg-blue-50 text-blue-700 rounded hover:bg-blue-100 transition'>
                    → Manage Products
                  </Link>
                  <button onClick={() => setActiveTab('users')} className='w-full text-left px-3 py-2 bg-purple-50 text-purple-700 rounded hover:bg-purple-100 transition'>
                    → Manage Users
                  </button>
                  <Link to='/admin/orders' className='block px-3 py-2 bg-green-50 text-green-700 rounded hover:bg-green-100 transition'>
                    → View Orders
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}

        {/* USER MANAGEMENT TAB */}
        {activeTab === 'users' && (
          <>
            <h1 className='text-4xl font-bold mb-8 text-slate-900'>User Management</h1>

            <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
              <div className='overflow-x-auto'>
                <table className='w-full'>
                  <thead className='bg-gradient-to-r from-slate-900 to-slate-800 text-white'>
                    <tr>
                      <th className='px-6 py-4 text-left'>User</th>
                      <th className='px-6 py-4 text-left'>Email</th>
                      <th className='px-6 py-4 text-left'>Role</th>
                      <th className='px-6 py-4 text-left'>Status</th>
                      <th className='px-6 py-4 text-left'>Orders</th>
                      <th className='px-6 py-4 text-left'>Spent</th>
                      <th className='px-6 py-4 text-center'>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className='border-b hover:bg-gray-50 transition'>
                        <td className='px-6 py-4 font-semibold text-slate-900'>{user.name}</td>
                        <td className='px-6 py-4 text-gray-600'>{user.email}</td>
                        <td className='px-6 py-4'>
                          <span className='px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700'>
                            {user.role}
                          </span>
                        </td>
                        <td className='px-6 py-4'>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${user.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {user.status}
                          </span>
                        </td>
                        <td className='px-6 py-4 text-gray-600'>{user.totalOrders}</td>
                        <td className='px-6 py-4 font-semibold text-slate-900'>${user.spent}</td>
                        <td className='px-6 py-4'>
                          <div className='flex justify-center gap-2'>
                            <button onClick={() => handleViewUser(user)} className='p-2 text-blue-600 hover:bg-blue-50 rounded transition' title='View Details'>
                              <FiEye size={18} />
                            </button>
                            <button onClick={() => handleBlockUser(user.id)} className={`p-2 rounded transition ${user.status === 'blocked' ? 'text-red-600 hover:bg-red-50' : 'text-orange-600 hover:bg-orange-50'}`} title={user.status === 'blocked' ? 'Unblock' : 'Block'}>
                              <FiLock size={18} />
                            </button>
                            <button onClick={() => handleDeleteUser(user.id)} className='p-2 text-red-600 hover:bg-red-50 rounded transition' title='Delete'>
                              <FiTrash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* ACTIVITY LOGS TAB */}
        {activeTab === 'activity' && (
          <>
            <h1 className='text-4xl font-bold mb-8 text-slate-900'>Activity Logs</h1>

            <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
              <div className='overflow-x-auto'>
                <table className='w-full'>
                  <thead className='bg-gradient-to-r from-slate-900 to-slate-800 text-white'>
                    <tr>
                      <th className='px-6 py-4 text-left'>User</th>
                      <th className='px-6 py-4 text-left'>Action</th>
                      <th className='px-6 py-4 text-left'>Details</th>
                      <th className='px-6 py-4 text-left'>Type</th>
                      <th className='px-6 py-4 text-left'>Timestamp</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activityLogs.map((log) => (
                      <tr key={log.id} className='border-b hover:bg-gray-50 transition'>
                        <td className='px-6 py-4 font-semibold text-slate-900'>{log.user}</td>
                        <td className='px-6 py-4 text-gray-700'>{log.action}</td>
                        <td className='px-6 py-4 text-gray-600'>{log.details}</td>
                        <td className='px-6 py-4'>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            log.type === 'order' ? 'bg-blue-100 text-blue-700' :
                            log.type === 'admin' ? 'bg-red-100 text-red-700' :
                            log.type === 'payment' ? 'bg-green-100 text-green-700' :
                            log.type === 'review' ? 'bg-purple-100 text-purple-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {log.type}
                          </span>
                        </td>
                        <td className='px-6 py-4 text-gray-600 text-sm'>{log.timestamp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>

      {/* User Detail Modal */}
      {showUserModal && selectedUser && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white rounded-lg shadow-2xl p-8 max-w-md w-full mx-4'>
            <div className='flex justify-between items-center mb-6'>
              <h2 className='text-2xl font-bold text-slate-900'>User Details</h2>
              <button onClick={() => setShowUserModal(false)} className='text-gray-500 hover:text-gray-700'>
                <FiX size={24} />
              </button>
            </div>

            <div className='space-y-4'>
              <div>
                <p className='text-gray-600 text-sm font-semibold'>Name</p>
                <p className='text-slate-900 font-semibold'>{selectedUser.name}</p>
              </div>
              <div>
                <p className='text-gray-600 text-sm font-semibold'>Email</p>
                <p className='text-slate-900'>{selectedUser.email}</p>
              </div>
              <div>
                <p className='text-gray-600 text-sm font-semibold'>Role</p>
                <p className='text-slate-900'>{selectedUser.role}</p>
              </div>
              <div>
                <p className='text-gray-600 text-sm font-semibold'>Status</p>
                <p className={`font-semibold ${selectedUser.status === 'active' ? 'text-green-600' : 'text-red-600'}`}>
                  {selectedUser.status}
                </p>
              </div>
              <div>
                <p className='text-gray-600 text-sm font-semibold'>Member Since</p>
                <p className='text-slate-900'>{selectedUser.joinDate}</p>
              </div>
              <div>
                <p className='text-gray-600 text-sm font-semibold'>Total Orders</p>
                <p className='text-slate-900'>{selectedUser.totalOrders}</p>
              </div>
              <div>
                <p className='text-gray-600 text-sm font-semibold'>Total Spent</p>
                <p className='text-slate-900 font-bold'>${selectedUser.spent}</p>
              </div>

              <div className='flex gap-3 mt-6'>
                <button onClick={() => { handleBlockUser(selectedUser.id); setShowUserModal(false); }} className='flex-1 px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 transition'>
                  {selectedUser.status === 'blocked' ? 'Unblock' : 'Block'} User
                </button>
                <button onClick={() => setShowUserModal(false)} className='flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition'>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
