import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiX, FiPlus } from 'react-icons/fi';
import { useAuthStore } from '../../store/authStore';
import { useVendorProductStore } from '../../store/vendorProductStore';

const AddProduct = () => {
  const navigate = useNavigate();
  const { vendorId } = useAuthStore();
  const { addProduct, addCategory, addSubcategory, categories, getSubcategories } = useVendorProductStore();
  const [loading, setLoading] = useState(false);
  const [features, setFeatures] = useState(['']);
  const [images, setImages] = useState(['']);
  const [showNewCategoryModal, setShowNewCategoryModal] = useState(false);
  const [showNewSubcategoryModal, setShowNewSubcategoryModal] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newSubcategoryName, setNewSubcategoryName] = useState('');
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    subcategory: '',
    price: '',
    description: '',
    stock: '',
    imageLink: '',
    warranty: '',
    sku: '',
    rating: 0,
    reviews: 0
  });

  const subcategories = formData.category ? getSubcategories(formData.category) : [];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFeatureChange = (index, value) => {
    const newFeatures = [...features];
    newFeatures[index] = value;
    setFeatures(newFeatures);
  };

  const addFeature = () => {
    setFeatures([...features, '']);
  };

  const removeFeature = (index) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const handleImageChange = (index, value) => {
    const newImages = [...images];
    newImages[index] = value;
    setImages(newImages);
  };

  const addImage = () => {
    setImages([...images, '']);
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  // Handle Add New Category
  const handleAddNewCategory = () => {
    if (!newCategoryName.trim()) {
      alert('Please enter a category name');
      return;
    }

    addCategory(newCategoryName);
    setFormData(prev => ({
      ...prev,
      category: newCategoryName,
      subcategory: ''
    }));
    setNewCategoryName('');
    setShowNewCategoryModal(false);
  };

  // Handle Add New Subcategory
  const handleAddNewSubcategory = () => {
    if (!newSubcategoryName.trim() || !formData.category) {
      alert('Please enter a subcategory name and select a category');
      return;
    }

    addSubcategory(formData.category, newSubcategoryName);
    setFormData(prev => ({
      ...prev,
      subcategory: newSubcategoryName
    }));
    setNewSubcategoryName('');
    setShowNewSubcategoryModal(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate form
    if (!formData.name || !formData.category || !formData.price || !formData.stock || !formData.description || images.every(img => !img.trim())) {
      setErrors({
        name: !formData.name ? 'Product name is required' : '',
        category: !formData.category ? 'Category is required' : '',
        price: !formData.price ? 'Price is required' : '',
        stock: !formData.stock ? 'Stock quantity is required' : '',
        description: !formData.description ? 'Description is required' : '',
        imageLink: images.every(img => !img.trim()) ? 'At least one image is required' : ''
      });
      setLoading(false);
      return;
    }

    // Clear errors
    setErrors({});

    // Prepare product data
    const imageArray = images.filter(img => img.trim());
    const productData = {
      ...formData,
      features: features.filter(f => f.trim()),
      images: imageArray,
      image: imageArray[0] || '', // Use first image as main image
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      inStock: parseInt(formData.stock) > 0,
      vendorId: vendorId,
      createdAt: new Date().toISOString()
    };

    try {
      // Add product to store
      addProduct(productData);
      
      // Simulate API call
      setTimeout(() => {
        console.log('Product added:', productData);
        setSuccessMessage('✓ Product published successfully!');
        navigate('/vendor/dashboard');
        setLoading(false);
      }, 1500);
    } catch (error) {
      console.error('Error adding product:', error);
      setErrors({ submit: 'Failed to add product. Please try again.' });
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 py-8'>
      <div className='max-w-2xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Header */}
        <div className='flex items-center gap-4 mb-8'>
          <button
            onClick={() => navigate('/vendor/dashboard')}
            className='p-2 hover:bg-gray-200 rounded-lg transition'
          >
            <FiArrowLeft size={24} className='text-slate-900' />
          </button>
          <h1 className='text-4xl font-bold text-slate-900'>List New Product</h1>
        </div>

        {/* Main Form Card */}
        <div className='bg-white rounded-xl shadow-lg p-6'>
          {/* Success Message */}
          {successMessage && (
            <div className='mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg'>
              {successMessage}
            </div>
          )}

          {/* Error Messages */}
          {Object.keys(errors).length > 0 && (
            <div className='mb-6 p-4 bg-red-100 border border-red-400 rounded-lg'>
              <p className='text-red-700 font-semibold mb-2'>Please fix the following errors:</p>
              <ul className='text-red-700 space-y-1'>
                {Object.entries(errors).map(([key, error]) => 
                  error && <li key={key}>• {error}</li>
                )}
              </ul>
            </div>
          )}

          <form onSubmit={handleSubmit} className='space-y-8'>
            {/* SECTION 1: BASIC INFORMATION */}
            <div className='border-b pb-8'>
              <h2 className='text-2xl font-bold text-slate-900 mb-6 flex items-center'>
                <span className='bg-teal-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3'>1</span>
                Basic Information
              </h2>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {/* Product Name */}
                <div className='md:col-span-2'>
                  <label className='block text-sm font-semibold text-slate-900 mb-2'>
                    Product Name *
                  </label>
                  <input
                    type='text'
                    name='name'
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder='e.g., Wireless Headphones Pro'
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-teal-500 transition ${errors.name ? 'border-red-500' : 'border-gray-200'}`}
                    required
                  />
                  {errors.name && <p className='text-red-600 text-sm mt-1'>{errors.name}</p>}
                </div>

                {/* Category */}
                <div>
                  <label className='block text-sm font-semibold text-slate-900 mb-2'>
                    Category *
                  </label>
                  <div className='flex gap-2'>
                    <select
                      name='category'
                      value={formData.category}
                      onChange={handleInputChange}
                      className={`flex-1 px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-teal-500 transition ${errors.category ? 'border-red-500' : 'border-gray-200'}`}
                      required
                    >
                      <option value=''>Select Category</option>
                      {categories.map(cat => (
                        <option key={cat.name} value={cat.name}>{cat.name}</option>
                      ))}
                    </select>
                    <button
                      type='button'
                      onClick={() => setShowNewCategoryModal(true)}
                      className='px-4 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition font-semibold'
                      title='Create new category'
                    >
                      <FiPlus size={20} />
                    </button>
                  </div>
                  {errors.category && <p className='text-red-600 text-sm mt-1'>{errors.category}</p>}
                </div>

                {/* Subcategory */}
                <div>
                  <label className='block text-sm font-semibold text-slate-900 mb-2'>
                    Subcategory
                  </label>
                  <div className='flex gap-2'>
                    <select
                      name='subcategory'
                      value={formData.subcategory}
                      onChange={handleInputChange}
                      disabled={!formData.category}
                      className='flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 transition disabled:bg-gray-100'
                    >
                      <option value=''>Select Subcategory</option>
                      {subcategories.map(sub => (
                        <option key={sub} value={sub}>{sub}</option>
                      ))}
                    </select>
                    <button
                      type='button'
                      onClick={() => setShowNewSubcategoryModal(true)}
                      disabled={!formData.category}
                      className='px-4 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed'
                      title='Create new subcategory'
                    >
                      <FiPlus size={20} />
                    </button>
                  </div>
                </div>

                {/* SKU */}
                <div>
                  <label className='block text-sm font-semibold text-slate-900 mb-2'>
                    SKU (Product Code)
                  </label>
                  <input
                    type='text'
                    name='sku'
                    value={formData.sku}
                    onChange={handleInputChange}
                    placeholder='e.g., WHP-PRO-001'
                    className='w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 transition'
                  />
                </div>

                {/* Warranty */}
                <div>
                  <label className='block text-sm font-semibold text-slate-900 mb-2'>
                    Warranty Period
                  </label>
                  <input
                    type='text'
                    name='warranty'
                    value={formData.warranty}
                    onChange={handleInputChange}
                    placeholder='e.g., 1 Year, 30 Days, No Warranty'
                    className='w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 transition'
                  />
                </div>
              </div>
            </div>

            {/* SECTION 2: PRICING & INVENTORY */}
            <div className='border-b pb-8'>
              <h2 className='text-2xl font-bold text-slate-900 mb-6 flex items-center'>
                <span className='bg-teal-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3'>2</span>
                Pricing & Inventory
              </h2>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {/* Price */}
                <div>
                  <label className='block text-sm font-semibold text-slate-900 mb-2'>
                    Price (USD) *
                  </label>
                  <div className='relative'>
                    <span className='absolute left-4 top-3 text-gray-600 font-semibold'>$</span>
                    <input
                      type='number'
                      name='price'
                      value={formData.price}
                      onChange={handleInputChange}
                      placeholder='99.99'
                      step='0.01'
                      min='0'
                      className={`w-full px-4 py-3 pl-8 border-2 rounded-lg focus:outline-none focus:border-teal-500 transition ${errors.price ? 'border-red-500' : 'border-gray-200'}`}
                      required
                    />
                  </div>
                  {errors.price && <p className='text-red-600 text-sm mt-1'>{errors.price}</p>}
                </div>

                {/* Stock Quantity */}
                <div>
                  <label className='block text-sm font-semibold text-slate-900 mb-2'>
                    Stock Quantity *
                  </label>
                  <input
                    type='number'
                    name='stock'
                    value={formData.stock}
                    onChange={handleInputChange}
                    placeholder='e.g., 100'
                    min='0'
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-teal-500 transition ${errors.stock ? 'border-red-500' : 'border-gray-200'}`}
                    required
                  />
                  {errors.stock && <p className='text-red-600 text-sm mt-1'>{errors.stock}</p>}
                </div>
              </div>
            </div>

            {/* SECTION 3: DESCRIPTION */}
            <div className='border-b pb-8'>
              <h2 className='text-2xl font-bold text-slate-900 mb-6 flex items-center'>
                <span className='bg-teal-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3'>3</span>
                Description
              </h2>

              <div>
                <label className='block text-sm font-semibold text-slate-900 mb-2'>
                  Product Description *
                </label>
                <textarea
                  name='description'
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder='Write a detailed description of your product...'
                  rows='3'
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-teal-500 transition resize-none ${errors.description ? 'border-red-500' : 'border-gray-200'}`}
                  required
                />
                {errors.description && <p className='text-red-600 text-sm mt-1'>{errors.description}</p>}
                <p className='text-sm text-gray-500 mt-2'>
                  {formData.description.length}/500 characters
                </p>
              </div>
            </div>

            {/* SECTION 4: FEATURES */}
            <div className='border-b pb-8'>
              <h2 className='text-2xl font-bold text-slate-900 mb-6 flex items-center'>
                <span className='bg-teal-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3'>4</span>
                Key Features
              </h2>

              <div className='space-y-3'>
                {features.map((feature, index) => (
                  <div key={index} className='flex gap-3 items-end'>
                    <div className='flex-1'>
                      <input
                        type='text'
                        value={feature}
                        onChange={(e) => handleFeatureChange(index, e.target.value)}
                        placeholder={`Feature ${index + 1} (e.g., Noise Cancellation)`}
                        className='w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 transition'
                      />
                    </div>
                    {features.length > 1 && (
                      <button
                        type='button'
                        onClick={() => removeFeature(index)}
                        className='p-3 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition'
                      >
                        <FiX size={18} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <button
                type='button'
                onClick={addFeature}
                className='mt-4 flex items-center gap-2 px-4 py-2 bg-teal-50 text-teal-600 rounded-lg hover:bg-teal-100 transition font-semibold'
              >
                <FiPlus size={18} /> Add Feature
              </button>
            </div>

            {/* SECTION 5: IMAGES */}
            <div className='border-b pb-8'>
              <h2 className='text-2xl font-bold text-slate-900 mb-6 flex items-center'>
                <span className='bg-teal-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3'>5</span>
                Product Images
              </h2>

              <div className='space-y-3'>
                {images.map((image, index) => (
                  <div key={index} className='flex gap-3 items-end'>
                    <div className='flex-1'>
                      <input
                        type='url'
                        value={image}
                        onChange={(e) => handleImageChange(index, e.target.value)}
                        placeholder='Paste image URL (e.g., https://images.unsplash.com/...)'
                        className='w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 transition'
                      />
                      {image && (
                        <img src={image} alt={`Preview ${index + 1}`} className='mt-2 h-20 w-20 object-cover rounded' />
                      )}
                    </div>
                    {images.length > 1 && (
                      <button
                        type='button'
                        onClick={() => removeImage(index)}
                        className='p-3 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition'
                      >
                        <FiX size={18} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {errors.imageLink && <p className='text-red-600 text-sm mb-3'>{errors.imageLink}</p>}

              <button
                type='button'
                onClick={addImage}
                className='mt-4 flex items-center gap-2 px-4 py-2 bg-teal-50 text-teal-600 rounded-lg hover:bg-teal-100 transition font-semibold'
              >
                <FiPlus size={18} /> Add Image
              </button>
            </div>

            {/* SECTION 6: SUBMIT */}
            <div className='flex gap-4'>
              <button
                type='submit'
                disabled={loading}
                className='flex-1 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold rounded-lg hover:from-teal-600 hover:to-cyan-600 transition disabled:opacity-50'
              >
                {loading ? 'Publishing Product...' : 'Publish Product'}
              </button>
              <button
                type='button'
                onClick={() => navigate('/vendor/dashboard')}
                className='flex-1 py-3 border-2 border-gray-300 text-slate-900 font-bold rounded-lg hover:bg-gray-50 transition'
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        {/* Info Box */}
        <div className='mt-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded'>
          <h3 className='font-bold text-blue-900 mb-2'>Ã°Å¸â€™Â¡ Pro Tips for Better Product Listings:</h3>
          <ul className='text-blue-800 space-y-1 text-sm'>
            <li>Ã¢Å“â€œ Use clear, descriptive product names that include key features</li>
            <li>Ã¢Å“â€œ Add high-quality product images from different angles</li>
            <li>Ã¢Å“â€œ List the most important features first</li>
            <li>Ã¢Å“â€œ Provide accurate stock quantities to avoid overselling</li>
            <li>Ã¢Å“â€œ Set competitive prices based on market research</li>
            <li>Ã¢Å“â€œ Create custom categories and subcategories for your products</li>
          </ul>
        </div>
      </div>

      {/* New Category Modal */}
      {showNewCategoryModal && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white rounded-lg shadow-2xl p-6 max-w-md w-full mx-4'>
            <div className='flex justify-between items-center mb-4'>
              <h2 className='text-2xl font-bold text-slate-900'>Create New Category</h2>
              <button onClick={() => setShowNewCategoryModal(false)} className='p-1'>
                <FiX size={24} className='text-gray-500' />
              </button>
            </div>

            <input
              type='text'
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder='Enter category name (e.g., Smart Watches)'
              className='w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 transition mb-4'
            />

            <div className='flex gap-3'>
              <button
                onClick={handleAddNewCategory}
                className='flex-1 px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition font-semibold'
              >
                Create Category
              </button>
              <button
                onClick={() => setShowNewCategoryModal(false)}
                className='flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition font-semibold'
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Subcategory Modal */}
      {showNewSubcategoryModal && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white rounded-lg shadow-2xl p-6 max-w-md w-full mx-4'>
            <div className='flex justify-between items-center mb-4'>
              <h2 className='text-2xl font-bold text-slate-900'>Create New Subcategory</h2>
              <button onClick={() => setShowNewSubcategoryModal(false)} className='p-1'>
                <FiX size={24} className='text-gray-500' />
              </button>
            </div>

            <p className='text-gray-600 mb-3 text-sm'>
              Adding to: <span className='font-semibold text-slate-900'>{formData.category}</span>
            </p>

            <input
              type='text'
              value={newSubcategoryName}
              onChange={(e) => setNewSubcategoryName(e.target.value)}
              placeholder='Enter subcategory name (e.g., Gaming Headsets)'
              className='w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 transition mb-4'
            />

            <div className='flex gap-3'>
              <button
                onClick={handleAddNewSubcategory}
                className='flex-1 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition font-semibold'
              >
                Create Subcategory
              </button>
              <button
                onClick={() => setShowNewSubcategoryModal(false)}
                className='flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition font-semibold'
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

export default AddProduct;
