import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { setUser, setRole } = useAuthStore();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));

      // Create user
      const user = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        email: formData.email,
        role: formData.role
      };

      // Auto-login after registration
      setUser(user);
      setRole(formData.role);

      navigate('/');
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4'>
      <div className='max-w-md w-full bg-white rounded-lg shadow-md p-8'>
        <h2 className='text-3xl font-bold text-center mb-8'>Create Account</h2>

        {error && (
          <div className='mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded'>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label className='block text-gray-700 font-bold mb-2'>Full Name</label>
            <input
              type='text'
              name='name'
              value={formData.name}
              onChange={handleChange}
              className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600'
              placeholder='John Doe'
              required
            />
          </div>
          <div>
            <label className='block text-gray-700 font-bold mb-2'>Email</label>
            <input
              type='email'
              name='email'
              value={formData.email}
              onChange={handleChange}
              className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600'
              placeholder='john@example.com'
              required
            />
          </div>
          <div>
            <label className='block text-gray-700 font-bold mb-2'>Account Type</label>
            <select
              name='role'
              value={formData.role}
              onChange={handleChange}
              className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600'
            >
              <option value='user'>Customer</option>
              <option value='vendor'>Vendor</option>
              <option value='admin'>Admin</option>
            </select>
          </div>
          <div>
            <label className='block text-gray-700 font-bold mb-2'>Password</label>
            <input
              type='password'
              name='password'
              value={formData.password}
              onChange={handleChange}
              className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600'
              placeholder='At least 6 characters'
              required
            />
          </div>
          <div>
            <label className='block text-gray-700 font-bold mb-2'>Confirm Password</label>
            <input
              type='password'
              name='confirmPassword'
              value={formData.confirmPassword}
              onChange={handleChange}
              className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600'
              placeholder='Repeat password'
              required
            />
          </div>
          <button
            type='submit'
            disabled={isLoading}
            className='w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-bold disabled:bg-gray-400'
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className='text-center mt-6'>
          Already have an account?{' '}
          <Link to='/login' className='text-blue-600 hover:underline font-semibold'>
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;