// Product Service - Handle all product-related operations
const mockProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    category: 'Electronics',
    vendor: 'TechBrand',
    rating: 4.5,
    reviews: 128,
    stock: 45,
    description: 'Premium wireless headphones with noise cancellation',
    features: ['Noise Cancellation', 'Bluetooth 5.0', '30hr Battery'],
    inStock: true
  },
  {
    id: 2,
    name: 'USB-C Cable',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500',
    category: 'Accessories',
    vendor: 'CablePlus',
    rating: 4.8,
    reviews: 287,
    stock: 150,
    description: 'Durable USB-C charging cable with fast charging support',
    features: ['Fast Charging', 'Durable', '2m Length'],
    inStock: true
  },
  {
    id: 3,
    name: 'Webcam 4K',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=500',
    category: 'Electronics',
    vendor: 'VideoTech',
    rating: 4.6,
    reviews: 95,
    stock: 25,
    description: '4K Ultra HD webcam for streaming and video calls',
    features: ['4K Resolution', 'Auto Focus', 'Built-in Mic'],
    inStock: true
  },
  {
    id: 4,
    name: 'Portable Power Bank',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500',
    category: 'Accessories',
    vendor: 'PowerPlus',
    rating: 4.4,
    reviews: 156,
    stock: 0,
    description: '20000mAh portable power bank with fast charging',
    features: ['20000mAh', 'USB-C', 'LED Display'],
    inStock: false
  },
  {
    id: 5,
    name: 'Mechanical Keyboard',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1587829191301-6c6b53d0e35d?w=500',
    category: 'Peripherals',
    vendor: 'KeyMaster',
    rating: 4.7,
    reviews: 203,
    stock: 60,
    description: 'RGB Mechanical keyboard with custom switches',
    features: ['Mechanical Switches', 'RGB Lighting', 'Wireless'],
    inStock: true
  }
];

export const productService = {
  // Get all products
  getAllProducts: async () => {
    return new Promise(resolve => {
      setTimeout(() => resolve(mockProducts), 500);
    });
  },

  // Get single product
  getProductById: async (id) => {
    return new Promise(resolve => {
      setTimeout(() => {
        const product = mockProducts.find(p => p.id === parseInt(id));
        resolve(product);
      }, 300);
    });
  },

  // Get products by category
  getProductsByCategory: async (category) => {
    return new Promise(resolve => {
      setTimeout(() => {
        const products = mockProducts.filter(p => p.category === category);
        resolve(products);
      }, 300);
    });
  },

  // Search products
  searchProducts: async (query) => {
    return new Promise(resolve => {
      setTimeout(() => {
        const results = mockProducts.filter(p =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
        );
        resolve(results);
      }, 300);
    });
  },

  // Get featured products
  getFeaturedProducts: async () => {
    return new Promise(resolve => {
      setTimeout(() => {
        const featured = mockProducts.slice(0, 3);
        resolve(featured);
      }, 300);
    });
  },

  // Update stock
  updateStock: async (productId, quantity) => {
    return new Promise(resolve => {
      setTimeout(() => {
        const product = mockProducts.find(p => p.id === productId);
        if (product) {
          product.stock = Math.max(0, product.stock - quantity);
          product.inStock = product.stock > 0;
        }
        resolve(product);
      }, 200);
    });
  },

  // Get stock availability
  checkStock: async (productId, quantity) => {
    return new Promise(resolve => {
      setTimeout(() => {
        const product = mockProducts.find(p => p.id === productId);
        resolve(product && product.stock >= quantity);
      }, 100);
    });
  }
};
