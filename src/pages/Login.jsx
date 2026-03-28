import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRoleState] = useState('user');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { setUser, setRole } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (!email || !password) {
        setError('Please fill in all fields');
        return;
      }

      await new Promise(resolve => setTimeout(resolve, 500));

      const user = {
        id: '1',
        name: email.split('@')[0],
        email: email,
        role: role
      };

      setUser(user);
      setRole(role);
      
      navigate('/');
    } catch (err) {
      setError('Login failed. Please try again.');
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
            <label className='block text-gray-700 font-bold mb-2'>Login As</label>
            <select
              value={role}
              onChange={(e) => setRoleState(e.target.value)}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600'
              placeholder='Any password'
              required
            />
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
          <p className='text-sm font-semibold mb-2'>🔑 Demo Credentials:</p>
          <ul className='text-sm text-gray-600 space-y-1'>
            <li>• Email: any email</li>
            <li>• Password: any password</li>
            <li>• Select your role: Customer / Vendor / Admin</li>
            <li>• ✓ All logins work!</li>
          </ul>
        </div>

        <p className='text-center mt-6'>
          No account?{' '}
          <Link to='/register' className='text-blue-600 hover:underline font-semibold'>
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;