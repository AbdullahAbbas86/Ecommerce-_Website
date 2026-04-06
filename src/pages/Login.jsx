import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (!email || !password) {
        setError('Please fill in all fields');
        setIsLoading(false);
        return;
      }

      const result = await login(email, password, role);
      
      if (result.success) {
        navigate('/');
      } else {
        setError(result.error || 'Login failed. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4'>
      <div className='max-w-md w-full bg-white rounded-lg shadow-md p-8'>
        <h2 className='text-3xl font-bold text-center mb-8'>Login</h2>
        
        {error && (
          <div className='mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded'>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label className='block text-gray-700 font-bold mb-2'>Email</label>
            <input
              type='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600'
              placeholder='user@example.com'
              required
            />
          </div>
          <div>
            <label className='block text-gray-700 font-bold mb-2'>Password</label>
            <input
              type='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600'
              placeholder='Enter your password'
              required
            />
          </div>

          <div>
            <label className='block text-gray-700 font-bold mb-2'>Login As *</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600'
            >
              <option value='user'>Customer</option>
              <option value='vendor'>Vendor</option>
              <option value='admin'>Admin</option>
            </select>
          </div>

          <button
            type='submit'
            disabled={isLoading}
            className='w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-bold disabled:bg-gray-400'
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className='mt-6 p-4 bg-blue-50 rounded-lg'>
          <p className='text-sm font-semibold mb-2'>ℹ️ Registration Required:</p>
          <p className='text-sm text-gray-600 mb-3'>
            You must register an account before you can log in. Use the link below to create a new account with your email and password.
          </p>
          <p className='text-sm font-semibold mb-1'>🔐 Select Your Role:</p>
          <p className='text-sm text-gray-600'>
            Choose which role to login as (Customer, Vendor, or Admin) when registered.
          </p>
        </div>

        <p className='text-center mt-6'>
          Don't have an account?{' '}
          <Link to='/register' className='text-blue-600 hover:underline font-semibold'>
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;