// Product Service - Handle all product-related operations
import { useVendorProductStore } from '../store/vendorProductStore';

const mockProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    category: 'Electronics',
    subcategory: 'Headphones',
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
    category: 'Electronics',
    subcategory: 'Cables',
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
    subcategory: 'Webcams',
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
    category: 'Electronics',
    subcategory: 'Power Banks',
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
    subcategory: 'Keyboards',
    vendor: 'KeyMaster',
    rating: 4.7,
    reviews: 203,
    stock: 60,
    description: 'RGB Mechanical keyboard with custom switches',
    features: ['Mechanical Switches', 'RGB Lighting', 'Wireless'],
    inStock: true
  },
  {
    id: 6,
    name: 'iPhone 15 Case',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1592286927505-1fed6c3d4311?w=500',
    category: 'Accessories',
    subcategory: 'Phone Accessories',
    vendor: 'CaseMaster',
    rating: 4.6,
    reviews: 320,
    stock: 200,
    description: 'Durable protective case for iPhone 15',
    features: ['Drop Protection', 'Slim Design', 'Wireless Charging'],
    inStock: true
  },
  {
    id: 7,
    name: 'Laptop Stand',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
    category: 'Accessories',
    subcategory: 'Computer Accessories',
    vendor: 'TechDesk',
    rating: 4.5,
    reviews: 145,
    stock: 75,
    description: 'Adjustable aluminum laptop stand',
    features: ['Adjustable', 'Aluminum', 'Portable'],
    inStock: true
  },
  {
    id: 8,
    name: 'Smart Watch',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    category: 'Accessories',
    subcategory: 'Smart Devices',
    vendor: 'WearTech',
    rating: 4.7,
    reviews: 412,
    stock: 85,
    description: 'Advanced fitness tracking smart watch',
    features: ['Heart Rate Monitor', 'GPS', '5 Day Battery'],
    inStock: true
  },
  {
    id: 9,
    name: 'Optical Mouse',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
    category: 'Peripherals',
    subcategory: 'Mice',
    vendor: 'ClickTech',
    rating: 4.4,
    reviews: 256,
    stock: 120,
    description: 'Precision optical gaming mouse',
    features: ['Optical Sensor', 'Programmable', 'Wireless'],
    inStock: true
  },
  {
    id: 10,
    name: '4K Monitor',
    price: 349.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
    category: 'Peripherals',
    subcategory: 'Monitors',
    vendor: 'DisplayPro',
    rating: 4.8,
    reviews: 189,
    stock: 35,
    description: '32\" 4K Ultra HD Monitor with HDR',
    features: ['4K Resolution', 'HDR', '144Hz Refresh Rate'],
    inStock: true
  },
  {
    id: 11,
    name: 'Bluetooth Speaker',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
    category: 'Peripherals',
    subcategory: 'Speakers',
    vendor: 'SoundWave',
    rating: 4.6,
    reviews: 298,
    stock: 95,
    description: 'Portable wireless Bluetooth speaker',
    features: ['Waterproof', '360 Sound', '20hr Battery'],
    inStock: true
  },
  {
    id: 12,
    name: 'USB Flash Drive 256GB',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500',
    category: 'Storage',
    subcategory: 'USB Drives',
    vendor: 'DataMax',
    rating: 4.5,
    reviews: 176,
    stock: 150,
    description: 'High-speed USB 3.0 flash drive',
    features: ['256GB', 'USB 3.0', 'Portable'],
    inStock: true
  },
  {
    id: 13,
    name: 'External Hard Drive 2TB',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500',
    category: 'Storage',
    subcategory: 'External HDDs',
    vendor: 'StorageMax',
    rating: 4.7,
    reviews: 234,
    stock: 65,
    description: '2TB Portable external hard drive',
    features: ['2TB Storage', 'USB 3.0', 'Backup Software'],
    inStock: true
  },
  {
    id: 14,
    name: 'Memory Card 128GB',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500',
    category: 'Storage',
    subcategory: 'Memory Cards',
    vendor: 'CardTech',
    rating: 4.6,
    reviews: 312,
    stock: 200,
    description: '128GB High-speed memory card',
    features: ['128GB', '4K Video', 'Fast Transfer'],
    inStock: true
  },
  {
    id: 15,
    name: 'Wireless Mouse',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
    category: 'Peripherals',
    subcategory: 'Mice',
    vendor: 'ClickTech',
    rating: 4.5,
    reviews: 189,
    stock: 110,
    description: 'Wireless ergonomic mouse with silent clicks',
    features: ['Ergonomic', 'Silent Clicks', 'Wireless'],
    inStock: true
  },
  {
    id: 16,
    name: 'USB Keyboard',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1587829191301-6c6b53d0e35d?w=500',
    category: 'Peripherals',
    subcategory: 'Keyboards',
    vendor: 'KeyMaster',
    rating: 4.4,
    reviews: 156,
    stock: 80,
    description: 'Compact USB keyboard with quiet keys',
    features: ['Compact', 'Quiet Keys', 'USB Wired'],
    inStock: true
  },
  {
    id: 17,
    name: 'Phone Screen Protector',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1592286927505-1fed6c3d4311?w=500',
    category: 'Accessories',
    subcategory: 'Phone Accessories',
    vendor: 'ScreenGuard',
    rating: 4.7,
    reviews: 456,
    stock: 300,
    description: 'Tempered glass screen protector for phones',
    features: ['Tempered Glass', '9H Hardness', 'Easy Install'],
    inStock: true
  },
  {
    id: 18,
    name: 'USB Hub 7-Port',
    price: 44.99,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500',
    category: 'Accessories',
    subcategory: 'Computer Accessories',
    vendor: 'ConnectHub',
    rating: 4.6,
    reviews: 234,
    stock: 95,
    description: '7-port USB hub with fast charging',
    features: ['7 USB Ports', 'Fast Charging', 'Aluminum'],
    inStock: true
  },
  {
    id: 19,
    name: 'Lightning Cable',
    price: 16.99,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500',
    category: 'Electronics',
    subcategory: 'Cables',
    vendor: 'ApplePlus',
    rating: 4.8,
    reviews: 567,
    stock: 180,
    description: 'Official Lightning charging cable for Apple devices',
    features: ['Lightning', 'MFi Certified', '3m Length'],
    inStock: true
  },
  {
    id: 20,
    name: 'HD Webcam 1080p',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=500',
    category: 'Electronics',
    subcategory: 'Webcams',
    vendor: 'VideoTech',
    rating: 4.5,
    reviews: 178,
    stock: 45,
    description: '1080p HD webcam for video conferencing',
    features: ['1080p HD', 'Auto Focus', 'Wide Angle'],
    inStock: true
  },
  {
    id: 21,
    name: 'Fast Power Bank 65W',
    price: 54.99,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500',
    category: 'Electronics',
    subcategory: 'Power Banks',
    vendor: 'PowerPlus',
    rating: 4.6,
    reviews: 289,
    stock: 75,
    description: '65W Super fast charging power bank',
    features: ['65W Fast Charge', '30000mAh', 'USB-C'],
    inStock: true
  },
  {
    id: 22,
    name: 'Smart Watch Pro',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    category: 'Accessories',
    subcategory: 'Smart Devices',
    vendor: 'WearTech',
    rating: 4.8,
    reviews: 523,
    stock: 65,
    description: 'Professional smart watch with health tracking',
    features: ['ECG Monitor', 'Sleep Tracking', '7 Day Battery'],
    inStock: true
  },
  {
    id: 23,
    name: 'Ultra Wide Monitor 34"',
    price: 499.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
    category: 'Peripherals',
    subcategory: 'Monitors',
    vendor: 'DisplayPro',
    rating: 4.9,
    reviews: 267,
    stock: 25,
    description: '34" Ultra-wide curved monitor for productivity',
    features: ['34" Ultrawide', '3440x1440', '165Hz'],
    inStock: true
  },
  {
    id: 24,
    name: 'Premium Bluetooth Speaker Pro',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
    category: 'Peripherals',
    subcategory: 'Speakers',
    vendor: 'SoundWave',
    rating: 4.7,
    reviews: 412,
    stock: 55,
    description: 'Premium wireless speaker with surround sound',
    features: ['360 Surround', 'Waterproof', '40hr Battery'],
    inStock: true
  },
  {
    id: 25,
    name: 'SSD 1TB NVMe',
    price: 99.99,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500',
    category: 'Storage',
    subcategory: 'External HDDs',
    vendor: 'StorageMax',
    rating: 4.8,
    reviews: 345,
    stock: 85,
    description: '1TB portable NVMe SSD with high speed',
    features: ['1TB', 'NVMe', '1050MB/s'],
    inStock: true
  },
  {
    id: 26,
    name: 'USB Flash Drive 512GB',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500',
    category: 'Storage',
    subcategory: 'USB Drives',
    vendor: 'DataMax',
    rating: 4.6,
    reviews: 234,
    stock: 120,
    description: '512GB high-speed USB 3.1 flash drive',
    features: ['512GB', 'USB 3.1', 'Durable Metal'],
    inStock: true
  },
  {
    id: 27,
    name: 'SD Card 64GB',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500',
    category: 'Storage',
    subcategory: 'Memory Cards',
    vendor: 'CardTech',
    rating: 4.7,
    reviews: 289,
    stock: 250,
    description: '64GB Class 10 SD card for cameras',
    features: ['64GB', 'Class 10', '90MB/s'],
    inStock: true
  },
  {
    id: 28,
    name: 'RGB Mechanical Keyboard',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1587829191301-6c6b53d0e35d?w=500',
    category: 'Peripherals',
    subcategory: 'Keyboards',
    vendor: 'KeyMaster',
    rating: 4.8,
    reviews: 378,
    stock: 145,
    description: 'Professional RGB mechanical keyboard with hot-swap',
    features: ['RGB Lighting', 'Hot-swap', 'Aluminum Frame'],
    inStock: true
  },
  {
    id: 29,
    name: 'Gaming Mouse Pad',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
    category: 'Peripherals',
    subcategory: 'Mice',
    vendor: 'ClickTech',
    rating: 4.5,
    reviews: 123,
    stock: 200,
    description: 'XL gaming mouse pad with RGB lighting',
    features: ['XL Size', 'RGB', 'Non-slip Base'],
    inStock: true
  },
  {
    id: 30,
    name: 'Phone Charger 65W',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500',
    category: 'Accessories',
    subcategory: 'Phone Accessories',
    vendor: 'PowerPlus',
    rating: 4.7,
    reviews: 445,
    stock: 220,
    description: '65W fast charging adapter for phones and tablets',
    features: ['65W', 'GaN Technology', 'Multi Device'],
    inStock: true
  }
];

export const productService = {
  // Get all products (including vendor products)
  getAllProducts: async () => {
    return new Promise(resolve => {
      setTimeout(() => {
        // Get vendor products from the store
        const vendorStore = useVendorProductStore.getState();
        const vendorProducts = vendorStore.getVendorProducts();
        
        // Combine mock products with vendor products
        const allProducts = [...mockProducts, ...vendorProducts];
        resolve(allProducts);
      }, 500);
    });
  },

  // Get single product (including vendor products)
  getProductById: async (id) => {
    return new Promise(resolve => {
      setTimeout(() => {
        // Get vendor products from the store
        const vendorStore = useVendorProductStore.getState();
        const vendorProducts = vendorStore.getVendorProducts();
        
        // Combine mock products with vendor products
        const allProducts = [...mockProducts, ...vendorProducts];
        const product = allProducts.find(p => p.id === parseInt(id) || p.id === id);
        resolve(product);
      }, 300);
    });
  },

  // Get products by category (including vendor products)
  getProductsByCategory: async (category) => {
    return new Promise(resolve => {
      setTimeout(() => {
        // Get vendor products from the store
        const vendorStore = useVendorProductStore.getState();
        const vendorProducts = vendorStore.getVendorProducts();
        
        // Combine mock products with vendor products
        const allProducts = [...mockProducts, ...vendorProducts];
        const products = allProducts.filter(p => p.category === category);
        resolve(products);
      }, 300);
    });
  },

  // Get products by subcategory (including vendor products)
  getProductsBySubcategory: async (category, subcategory) => {
    return new Promise(resolve => {
      setTimeout(() => {
        // Get vendor products from the store
        const vendorStore = useVendorProductStore.getState();
        const vendorProducts = vendorStore.getVendorProducts();
        
        // Combine mock products with vendor products
        const allProducts = [...mockProducts, ...vendorProducts];
        const products = allProducts.filter(p => 
          p.category === category && p.subcategory === subcategory
        );
        resolve(products);
      }, 300);
    });
  },

  // Search products (including vendor products)
  searchProducts: async (query) => {
    return new Promise(resolve => {
      setTimeout(() => {
        // Get vendor products from the store
        const vendorStore = useVendorProductStore.getState();
        const vendorProducts = vendorStore.getVendorProducts();
        
        // Combine mock products with vendor products
        const allProducts = [...mockProducts, ...vendorProducts];
        const results = allProducts.filter(p =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
        );
        resolve(results);
      }, 300);
    });
  },

  // Get featured products (including vendor products)
  getFeaturedProducts: async () => {
    return new Promise(resolve => {
      setTimeout(() => {
        // Get vendor products from the store
        const vendorStore = useVendorProductStore.getState();
        const vendorProducts = vendorStore.getVendorProducts();
        
        // Combine mock products with vendor products
        const allProducts = [...mockProducts, ...vendorProducts];
        const featured = allProducts.slice(0, 6);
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
