import React, { useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useNavigate } from 'react-router-dom';

const ManageVendors = () => {
  const { isAuthenticated, isRole } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated || !isRole('admin')) {
      navigate('/login');
    }
  }, [isAuthenticated, isRole, navigate]);

  const vendors = [
    { id: 1, name: 'TechBrand', email: 'vendor@techbrand.com', status: 'active', products: 45 },
    { id: 2, name: 'CablePlus', email: 'vendor@cableplus.com', status: 'active', products: 32 },
    { id: 3, name: 'VideoTech', email: 'vendor@videotech.com', status: 'inactive', products: 18 }
  ];

  return (
    <div className='max-w-7xl mx-auto px-4 py-12'>
      <h1 className='text-4xl font-bold mb-8'>Manage Vendors</h1>

      <div className='bg-white rounded-lg shadow-md overflow-hidden'>
        <table className='w-full'>
          <thead className='bg-gray-100 border-b'>
            <tr>
              <th className='px-6 py-3 text-left'>Vendor Name</th>
              <th className='px-6 py-3 text-left'>Email</th>
              <th className='px-6 py-3 text-left'>Products</th>
              <th className='px-6 py-3 text-left'>Status</th>
              <th className='px-6 py-3 text-left'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map(vendor => (
              <tr key={vendor.id} className='border-b hover:bg-gray-50'>
                <td className='px-6 py-4 font-semibold'>{vendor.name}</td>
                <td className='px-6 py-4'>{vendor.email}</td>
                <td className='px-6 py-4'>{vendor.products}</td>
                <td className='px-6 py-4'>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    vendor.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {vendor.status}
                  </span>
                </td>
                <td className='px-6 py-4 space-x-2'>
                  <button className='text-blue-600 hover:underline text-sm'>View</button>
                  <button className='text-orange-600 hover:underline text-sm'>
                    {vendor.status === 'active' ? 'Deactivate' : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageVendors;
