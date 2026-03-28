import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { formatDate, formatPrice } from '../utils/helpers';
import { FiEdit, FiSave, FiX } from 'react-icons/fi';

const UserProfile = () => {
  const { user } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.city || '',
    state: user?.state || '',
    zipCode: user?.zipCode || '',
    country: user?.country || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // Save profile logic
    setIsEditing(false);
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 py-12'>
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Header */}
        <div className='mb-8 flex justify-between items-center'>
          <h1 className='text-4xl font-bold text-slate-900'>My Profile</h1>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition ${
              isEditing
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-teal-500 hover:bg-teal-600 text-white'
            }`}
          >
            {isEditing ? (
              <>
                <FiX size={18} /> <span>Cancel</span>
              </>
            ) : (
              <>
                <FiEdit size={18} /> <span>Edit Profile</span>
              </>
            )}
          </button>
        </div>

        {/* Profile Card */}
        <div className='bg-white rounded-xl shadow-lg p-8 mb-8'>
          <h2 className='text-2xl font-bold text-slate-900 mb-6'>Personal Information</h2>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {/* Name */}
            <div>
              <label className='block text-sm font-semibold text-gray-700 mb-2'>Full Name</label>
              {isEditing ? (
                <input
                  type='text'
                  name='name'
                  value={formData.name}
                  onChange={handleChange}
                  className='w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500'
                />
              ) : (
                <p className='text-lg text-slate-900'>{user?.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className='block text-sm font-semibold text-gray-700 mb-2'>Email</label>
              {isEditing ? (
                <input
                  type='email'
                  name='email'
                  value={formData.email}
                  onChange={handleChange}
                  className='w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500'
                />
              ) : (
                <p className='text-lg text-slate-900'>{user?.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className='block text-sm font-semibold text-gray-700 mb-2'>Phone</label>
              {isEditing ? (
                <input
                  type='tel'
                  name='phone'
                  value={formData.phone}
                  onChange={handleChange}
                  className='w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500'
                />
              ) : (
                <p className='text-lg text-slate-900'>{user?.phone || 'Not provided'}</p>
              )}
            </div>

            {/* Member Since */}
            <div>
              <label className='block text-sm font-semibold text-gray-700 mb-2'>Member Since</label>
              <p className='text-lg text-slate-900'>
                {user?.createdAt ? formatDate(user.createdAt) : 'Recently'}
              </p>
            </div>
          </div>

          {/* Address Section */}
          <h2 className='text-2xl font-bold text-slate-900 mt-10 mb-6'>Address</h2>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {/* Street Address */}
            <div className='md:col-span-2'>
              <label className='block text-sm font-semibold text-gray-700 mb-2'>Street Address</label>
              {isEditing ? (
                <input
                  type='text'
                  name='address'
                  value={formData.address}
                  onChange={handleChange}
                  className='w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500'
                />
              ) : (
                <p className='text-lg text-slate-900'>{formData.address || 'Not provided'}</p>
              )}
            </div>

            {/* City */}
            <div>
              <label className='block text-sm font-semibold text-gray-700 mb-2'>City</label>
              {isEditing ? (
                <input
                  type='text'
                  name='city'
                  value={formData.city}
                  onChange={handleChange}
                  className='w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500'
                />
              ) : (
                <p className='text-lg text-slate-900'>{formData.city || 'Not provided'}</p>
              )}
            </div>

            {/* State */}
            <div>
              <label className='block text-sm font-semibold text-gray-700 mb-2'>State</label>
              {isEditing ? (
                <input
                  type='text'
                  name='state'
                  value={formData.state}
                  onChange={handleChange}
                  className='w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500'
                />
              ) : (
                <p className='text-lg text-slate-900'>{formData.state || 'Not provided'}</p>
              )}
            </div>

            {/* ZIP Code */}
            <div>
              <label className='block text-sm font-semibold text-gray-700 mb-2'>ZIP Code</label>
              {isEditing ? (
                <input
                  type='text'
                  name='zipCode'
                  value={formData.zipCode}
                  onChange={handleChange}
                  className='w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500'
                />
              ) : (
                <p className='text-lg text-slate-900'>{formData.zipCode || 'Not provided'}</p>
              )}
            </div>

            {/* Country */}
            <div>
              <label className='block text-sm font-semibold text-gray-700 mb-2'>Country</label>
              {isEditing ? (
                <input
                  type='text'
                  name='country'
                  value={formData.country}
                  onChange={handleChange}
                  className='w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500'
                />
              ) : (
                <p className='text-lg text-slate-900'>{formData.country || 'Not provided'}</p>
              )}
            </div>
          </div>

          {/* Save Button */}
          {isEditing && (
            <button
              onClick={handleSave}
              className='mt-8 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-8 py-3 rounded-lg font-bold flex items-center space-x-2 transition'
            >
              <FiSave size={18} /> <span>Save Changes</span>
            </button>
          )}
        </div>

        {/* Account Stats */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          <div className='bg-white rounded-xl shadow-lg p-6'>
            <h3 className='text-gray-600 text-sm font-semibold mb-2'>Total Orders</h3>
            <p className='text-3xl font-bold text-teal-600'>12</p>
          </div>
          <div className='bg-white rounded-xl shadow-lg p-6'>
            <h3 className='text-gray-600 text-sm font-semibold mb-2'>Total Spent</h3>
            <p className='text-3xl font-bold text-teal-600'>{formatPrice(3599)}</p>
          </div>
          <div className='bg-white rounded-xl shadow-lg p-6'>
            <h3 className='text-gray-600 text-sm font-semibold mb-2'>Loyalty Points</h3>
            <p className='text-3xl font-bold text-teal-600'>1,250</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
