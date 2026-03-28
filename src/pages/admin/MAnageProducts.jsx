import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useProductStore } from '../../store/productStore';
import { useNavigate } from 'react-router-dom';

const ManageProducts = () => {
  const { isAuthenticated, isRole } = useAuthStore();
  const { products, fetchAllProducts } = useProductStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    stock: '',
    category: '',
    description: ''
  });

  useEffect(() => {
    if (!isAuthenticated || !isRole('admin')) {
      navigate('/login');
      return;
    }

    const load = async () => {
      await fetchAllProducts();
      setLoading(false);
    };
    load();
  }, [isAuthenticated, isRole, navigate, fetchAllProducts]);

  const handleAddProduct = (e) => {
    e.preventDefault();
    alert('Product added successfully! (Demo)');
    setFormData({ name: '', price: '', stock: '', category: '', description: '' });
    setShowForm(false);
  };

  if (loading) {
    return <div className='text-center py-12'>Loading...</div>;
  }

  return (
    <div className='max-w-7xl mx-auto px-4 py-12'>
      <div className='flex justify-between items-center mb-8'>
        <h1 className='text-4xl font-bold'>Manage Products</h1>
        <button
          onClick={() => setShowForm(true)}
          className='bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700'
        >
          + Add Product
        </button>
      </div>

      {/* Products Table */}
      <div className='bg-white rounded-lg shadow-md overflow-hidden'>
        <table className='w-full'>
          <thead className='bg-gray-100 border-b'>
            <tr>
              <th className='px-6 py-3 text-left'>Product Name</th>
              <th className='px-6 py-3 text-left'>Price</th>
              <th className='px-6 py-3 text-left'>Stock</th>
              <th className='px-6 py-3 text-left'>Category</th>
              <th className='px-6 py-3 text-left'>Rating</th>
              <th className='px-6 py-3 text-left'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id} className='border-b hover:bg-gray-50'>
                <td className='px-6 py-4'>
                  <div className='flex items-center gap-3'>
                    <img src={product.image} alt={product.name} className='w-10 h-10 rounded object-cover' />
                    <span className='font-semibold'>{product.name}</span>
                  </div>
                </td>
                <td className='px-6 py-4 font-semibold'>${product.price}</td>
                <td className='px-6 py-4'>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                  </span>
                </td>
                <td className='px-6 py-4'>{product.category}</td>
                <td className='px-6 py-4'>⭐ {product.rating}</td>
                <td className='px-6 py-4 space-x-2'>
                  <button className='text-blue-600 hover:underline text-sm'>Edit</button>
                  <button className='text-red-600 hover:underline text-sm'>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {products.length === 0 && (
          <div className='text-center py-8 text-gray-600'>No products found</div>
        )}
      </div>

      {/* Add Product Modal */}
      {showForm && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white rounded-lg p-8 max-w-md w-full'>
            <h2 className='text-xl font-bold mb-4'>Add New Product</h2>

            <form onSubmit={handleAddProduct} className='space-y-4'>
              <div>
                <label className='block font-semibold mb-2'>Product Name</label>
                <input
                  type='text'
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600'
                  required
                />
              </div>

              <div>
                <label className='block font-semibold mb-2'>Price</label>
                <input
                  type='number'
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600'
                  step='0.01'
                  required
                />
              </div>

              <div>
                <label className='block font-semibold mb-2'>Stock</label>
                <input
                  type='number'
                  value={formData.stock}
                  onChange={(e) => setFormData({...formData, stock: e.target.value})}
                  className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600'
                  required
                />
              </div>

              <div>
                <label className='block font-semibold mb-2'>Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600'
                  required
                >
                  <option value=''>Select Category</option>
                  <option value='Electronics'>Electronics</option>
                  <option value='Accessories'>Accessories</option>
                  <option value='Peripherals'>Peripherals</option>
                </select>
              </div>

              <div>
                <label className='block font-semibold mb-2'>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600'
                  rows='3'
                />
              </div>

              <div className='flex gap-3 pt-4'>
                <button
                  type='submit'
                  className='flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700'
                >
                  Add Product
                </button>
                <button
                  type='button'
                  onClick={() => setShowForm(false)}
                  className='flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400'
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageProducts;
