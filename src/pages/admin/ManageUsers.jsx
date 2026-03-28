import React, { useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useNavigate } from 'react-router-dom';

const ManageUsers = () => {
  const { isAuthenticated, isRole } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated || !isRole('admin')) {
      navigate('/login');
    }
  }, [isAuthenticated, isRole, navigate]);

  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'user', orders: 5, status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user', orders: 12, status: 'active' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'vendor', orders: 0, status: 'active' }
  ];

  return (
    <div className='max-w-7xl mx-auto px-4 py-12'>
      <h1 className='text-4xl font-bold mb-8'>Manage Users</h1>

      <div className='bg-white rounded-lg shadow-md overflow-hidden'>
        <table className='w-full'>
          <thead className='bg-gray-100 border-b'>
            <tr>
              <th className='px-6 py-3 text-left'>Name</th>
              <th className='px-6 py-3 text-left'>Email</th>
              <th className='px-6 py-3 text-left'>Role</th>
              <th className='px-6 py-3 text-left'>Orders</th>
              <th className='px-6 py-3 text-left'>Status</th>
              <th className='px-6 py-3 text-left'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} className='border-b hover:bg-gray-50'>
                <td className='px-6 py-4 font-semibold'>{user.name}</td>
                <td className='px-6 py-4'>{user.email}</td>
                <td className='px-6 py-4'>
                  <span className='px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800'>
                    {user.role}
                  </span>
                </td>
                <td className='px-6 py-4'>{user.orders}</td>
                <td className='px-6 py-4'>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className='px-6 py-4 space-x-2'>
                  <button className='text-blue-600 hover:underline text-sm'>View</button>
                  <button className='text-red-600 hover:underline text-sm'>Ban</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;
