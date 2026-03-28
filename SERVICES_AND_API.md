# ECOM Services & API Integration Guide

Complete documentation for services layer, API integration patterns, and backend communication.

## 📡 Services Architecture

The `src/services/` folder contains modules for backend communication using **Axios**.

```
src/services/
├── api.js           - Base Axios configuration
├── auth.js          - Authentication API calls
├── products.js      - Product API calls
├── orders.js        - Order API calls
├── payment.js       - Payment API calls
├── reviews.js       - Review API calls
├── admin.js         - Admin API calls
```

## 🔧 Base API Configuration

### api.js - Axios Instance Setup

```javascript
import axios from 'axios';

const API_BASE_URL = process.env.VITE_API_URL || 'http://localhost:3000/api';

// Create Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor - Add token
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

// Response interceptor - Handle errors
api.interceptors.response.use(
  response => response.data,
  error => {
    if (error.response?.status === 401) {
      // Redirect to login
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || error);
  }
);

export default api;
```

## 🔐 Authentication API

### auth.js - User Auth Endpoints

```javascript
import api from './api';

export const authService = {
  // User registration
  register: async (userData) => {
    return api.post('/auth/register', {
      name: userData.name,
      email: userData.email,
      password: userData.password,
      phone: userData.phone,
      role: userData.role || 'user'  // user, vendor, admin
    });
  },

  // User login
  login: async (credentials) => {
    return api.post('/auth/login', {
      email: credentials.email,
      password: credentials.password
    });
  },

  // Get current user
  getCurrentUser: async () => {
    return api.get('/auth/me');
  },

  // Update profile
  updateProfile: async (updates) => {
    return api.put('/auth/profile', updates);
  },

  // Change password
  changePassword: async (oldPassword, newPassword) => {
    return api.post('/auth/change-password', {
      oldPassword,
      newPassword
    });
  },

  // Reset password request
  resetPasswordRequest: async (email) => {
    return api.post('/auth/reset-password-request', { email });
  },

  // Reset password confirmation
  resetPassword: async (token, newPassword) => {
    return api.post('/auth/reset-password', { token, newPassword });
  },

  // Logout
  logout: async () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  }
};
```

**Usage Example**:
```javascript
import { authService } from '@/services/auth';

// Register
const user = await authService.register({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'Secure123!',
  phone: '+1-555-0100',
  role: 'user'
});

// Login
const response = await authService.login({
  email: 'john@example.com',
  password: 'Secure123!'
});

localStorage.setItem('authToken', response.token);
localStorage.setItem('user', JSON.stringify(response.user));
```

## 📦 Products API

### products.js - Product Endpoints

```javascript
import api from './api';

export const productService = {
  // Get all products
  getProducts: async (filters = {}) => {
    return api.get('/products', { params: filters });
  },

  // Get product by ID
  getProductById: async (id) => {
    return api.get(`/products/${id}`);
  },

  // Get featured products
  getFeaturedProducts: async () => {
    return api.get('/products/featured');
  },

  // Search products
  searchProducts: async (query, filters = {}) => {
    return api.get('/products/search', {
      params: { q: query, ...filters }
    });
  },

  // Get products by category
  getByCategory: async (category) => {
    return api.get(`/products/category/${category}`);
  },

  // Get related products
  getRelatedProducts: async (productId, limit = 4) => {
    return api.get(`/products/${productId}/related`, {
      params: { limit }
    });
  },

  // Create product (Admin/Vendor)
  createProduct: async (productData) => {
    return api.post('/products', productData);
  },

  // Update product (Admin/Vendor)
  updateProduct: async (id, updates) => {
    return api.put(`/products/${id}`, updates);
  },

  // Delete product (Admin/Vendor)
  deleteProduct: async (id) => {
    return api.delete(`/products/${id}`);
  },

  // Get product ratings
  getProductRating: async (id) => {
    return api.get(`/products/${id}/rating`);
  },

  // Bulk update inventory
  updateInventory: async (updates) => {
    return api.post('/products/inventory/bulk', { updates });
  }
};
```

**Usage Example**:
```javascript
import { productService } from '@/services/products';

// Get all products with filters
const products = await productService.getProducts({
  category: 'electronics',
  minPrice: 100,
  maxPrice: 1000,
  sortBy: 'newest',
  page: 1,
  limit: 20
});

// Search
const results = await productService.searchProducts('laptop', {
  category: 'electronics',
  minRating: 4
});

// Get related products
const related = await productService.getRelatedProducts(productId);
```

## 🛒 Orders API

### orders.js - Order Endpoints

```javascript
import api from './api';

export const orderService = {
  // Create order
  createOrder: async (orderData) => {
    return api.post('/orders', {
      items: orderData.items,
      shippingAddress: orderData.shippingAddress,
      shippingMethod: orderData.shippingMethod,
      paymentMethod: orderData.paymentMethod,
      couponCode: orderData.couponCode
    });
  },

  // Get user orders
  getUserOrders: async () => {
    return api.get('/orders/user');
  },

  // Get order by ID
  getOrderById: async (id) => {
    return api.get(`/orders/${id}`);
  },

  // Update order status (Admin)
  updateOrderStatus: async (id, status) => {
    return api.put(`/orders/${id}/status`, { status });
  },

  // Cancel order
  cancelOrder: async (id, reason = '') => {
    return api.post(`/orders/${id}/cancel`, { reason });
  },

  // Track order
  trackOrder: async (id) => {
    return api.get(`/orders/${id}/track`);
  },

  // Get order timeline
  getOrderTimeline: async (id) => {
    return api.get(`/orders/${id}/timeline`);
  },

  // Get all orders (Admin)
  getAllOrders: async (filters = {}) => {
    return api.get('/orders/admin', { params: filters });
  },

  // Create return request
  createReturn: async (orderId, returnData) => {
    return api.post(`/orders/${orderId}/return`, returnData);
  },

  // Get return info
  getReturn: async (returnId) => {
    return api.get(`/returns/${returnId}`);
  }
};
```

**Usage Example**:
```javascript
import { orderService } from '@/services/orders';

// Create order
const order = await orderService.createOrder({
  items: [
    { id: 1, quantity: 2, price: 99.99 },
    { id: 2, quantity: 1, price: 199.99 }
  ],
  shippingAddress: {
    street: '123 Main St',
    city: 'New York',
    state: 'NY',
    zip: '10001',
    country: 'USA'
  },
  shippingMethod: 'express',
  paymentMethod: 'stripe',
  couponCode: 'SAVE10'
});

// Track order
const status = await orderService.trackOrder(order.id);

// Get user orders
const userOrders = await orderService.getUserOrders();
```

## 💳 Payment API

### payment.js - Payment Processing

```javascript
import api from './api';
import { loadStripe } from '@stripe/js';

const STRIPE_PUBLIC_KEY = process.env.VITE_STRIPE_KEY;
let stripePromise;

function getStripe() {
  if (!stripePromise) {
    stripePromise = loadStripe(STRIPE_PUBLIC_KEY);
  }
  return stripePromise;
}

export const paymentService = {
  // Create payment intent
  createPaymentIntent: async (amount, currency = 'usd') => {
    return api.post('/payments/create-intent', {
      amount: Math.round(amount * 100), // Convert to cents
      currency
    });
  },

  // Process payment
  processPayment: async (paymentData) => {
    return api.post('/payments/process', {
      amount: paymentData.amount,
      currency: paymentData.currency || 'usd',
      paymentMethod: paymentData.paymentMethod,
      orderId: paymentData.orderId,
      cardToken: paymentData.cardToken
    });
  },

  // Validate card
  validateCard: async (cardData) => {
    return api.post('/payments/validate-card', {
      cardNumber: cardData.cardNumber,
      expiryDate: cardData.expiryDate,
      cvv: cardData.cvv
    });
  },

  // Get payment history
  getPaymentHistory: async () => {
    return api.get('/payments/history');
  },

  // Refund payment
  refundPayment: async (paymentId, amount = null) => {
    return api.post(`/payments/${paymentId}/refund`, { amount });
  },

  // Get Stripe instance
  getStripe: getStripe,

  // Create Stripe Elements
  createElements: async () => {
    const stripe = await getStripe();
    return stripe.elements();
  }
};
```

**Usage Example**:
```javascript
import { paymentService } from '@/services/payment';

// Create payment intent
const paymentIntent = await paymentService.createPaymentIntent(99.99);

// Process payment
const result = await paymentService.processPayment({
  amount: 99.99,
  paymentMethod: 'stripe',
  orderId: order.id,
  cardToken: token
});

// Get payment history
const payments = await paymentService.getPaymentHistory();

// Refund payment
const refund = await paymentService.refundPayment(paymentId, 50);
```

## ⭐ Reviews API

### reviews.js - Review Endpoints

```javascript
import api from './api';

export const reviewService = {
  // Get product reviews
  getProductReviews: async (productId) => {
    return api.get(`/products/${productId}/reviews`);
  },

  // Create review
  createReview: async (productId, reviewData) => {
    return api.post(`/products/${productId}/reviews`, {
      rating: reviewData.rating,
      title: reviewData.title,
      comment: reviewData.comment,
      images: reviewData.images || []
    });
  },

  // Update review
  updateReview: async (reviewId, updates) => {
    return api.put(`/reviews/${reviewId}`, updates);
  },

  // Delete review
  deleteReview: async (reviewId) => {
    return api.delete(`/reviews/${reviewId}`);
  },

  // Mark helpful
  markHelpful: async (reviewId) => {
    return api.post(`/reviews/${reviewId}/helpful`);
  },

  // Get average rating
  getAverageRating: async (productId) => {
    return api.get(`/products/${productId}/average-rating`);
  },

  // Get user reviews
  getUserReviews: async () => {
    return api.get('/reviews/user');
  }
};
```

**Usage Example**:
```javascript
import { reviewService } from '@/services/reviews';

// Get reviews for product
const reviews = await reviewService.getProductReviews(productId);

// Create review
const newReview = await reviewService.createReview(productId, {
  rating: 5,
  title: 'Great product!',
  comment: 'Excellent quality and fast shipping',
  images: [imageUrl1, imageUrl2]
});

// Mark as helpful
await reviewService.markHelpful(reviewId);

// Get average rating
const rating = await reviewService.getAverageRating(productId);
```

## 👥 Admin API

### admin.js - Admin Operations

```javascript
import api from './api';

export const adminService = {
  // Get dashboard stats
  getDashboardStats: async () => {
    return api.get('/admin/stats');
  },

  // Get all users
  getAllUsers: async (filters = {}) => {
    return api.get('/admin/users', { params: filters });
  },

  // Get user details
  getUserDetails: async (userId) => {
    return api.get(`/admin/users/${userId}`);
  },

  // Update user role
  updateUserRole: async (userId, role) => {
    return api.put(`/admin/users/${userId}/role`, { role });
  },

  // Suspend/activate user
  suspendUser: async (userId, suspended) => {
    return api.put(`/admin/users/${userId}/suspend`, { suspended });
  },

  // Get all vendors
  getAllVendors: async (filters = {}) => {
    return api.get('/admin/vendors', { params: filters });
  },

  // Approve vendor
  approveVendor: async (vendorId) => {
    return api.post(`/admin/vendors/${vendorId}/approve`);
  },

  // Reject vendor
  rejectVendor: async (vendorId, reason) => {
    return api.post(`/admin/vendors/${vendorId}/reject`, { reason });
  },

  // Get all orders
  getAllOrders: async (filters = {}) => {
    return api.get('/admin/orders', { params: filters });
  },

  // Update order status
  updateOrderStatus: async (orderId, status) => {
    return api.put(`/admin/orders/${orderId}/status`, { status });
  },

  // Get sales report
  getSalesReport: async (period = 'monthly') => {
    return api.get('/admin/reports/sales', { params: { period } });
  },

  // Get traffic report
  getTrafficReport: async (period = 'monthly') => {
    return api.get('/admin/reports/traffic', { params: { period } });
  },

  // Get customer insights
  getCustomerInsights: async () => {
    return api.get('/admin/reports/customers');
  },

  // Get product performance
  getProductPerformance: async () => {
    return api.get('/admin/reports/products');
  },

  // Get return requests
  getReturnRequests: async (filters = {}) => {
    return api.get('/admin/returns', { params: filters });
  },

  // Approve return
  approveReturn: async (returnId) => {
    return api.post(`/admin/returns/${returnId}/approve`);
  },

  // Reject return
  rejectReturn: async (returnId, reason) => {
    return api.post(`/admin/returns/${returnId}/reject`, { reason });
  }
};
```

**Usage Example**:
```javascript
import { adminService } from '@/services/admin';

// Get dashboard stats
const stats = await adminService.getDashboardStats();

// Get all users with filters
const users = await adminService.getAllUsers({
  role: 'user',
  page: 1,
  limit: 20,
  search: 'john'
});

// Get sales report
const sales = await adminService.getSalesReport('monthly');

// Approve vendor
await adminService.approveVendor(vendorId);

// Get return requests
const returns = await adminService.getReturnRequests({
  status: 'pending'
});
```

## 📡 Making API Requests in Components

### Basic Usage Pattern

```javascript
import { productService } from '@/services/products';
import { useState, useEffect } from 'react';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getProducts({
        category: 'electronics',
        page: 1,
        limit: 20
      });
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <div className="grid grid-cols-3 gap-4">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

### With Store Integration

```javascript
import { useProductStore } from '@/store/productStore';
import { productService } from '@/services/products';
import { useEffect } from 'react';

function ProductsPage() {
  const { products, loading, setProducts } = useProductStore();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await productService.getProducts();
      setProducts(data);
    } catch (error) {
      console.error('Failed to load products:', error);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="grid grid-cols-3 gap-4">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

## 🔗 API Endpoints Reference

### Authentication
```
POST   /api/auth/register          - Register user
POST   /api/auth/login             - Login user
GET    /api/auth/me                - Get current user
PUT    /api/auth/profile           - Update profile
POST   /api/auth/change-password   - Change password
```

### Products
```
GET    /api/products               - Get all products
GET    /api/products/:id           - Get product by ID
GET    /api/products/featured      - Get featured products
GET    /api/products/search        - Search products
GET    /api/products/category/:cat - Get by category
GET    /api/products/:id/related   - Get related products
POST   /api/products               - Create product (Auth)
PUT    /api/products/:id           - Update product (Auth)
DELETE /api/products/:id           - Delete product (Auth)
GET    /api/products/:id/rating    - Get product rating
```

### Orders
```
POST   /api/orders                 - Create order (Auth)
GET    /api/orders/user            - Get user orders (Auth)
GET    /api/orders/:id             - Get order by ID (Auth)
PUT    /api/orders/:id/status      - Update status (Admin)
POST   /api/orders/:id/cancel      - Cancel order (Auth)
GET    /api/orders/:id/track       - Track order (Auth)
GET    /api/orders/:id/timeline    - Get timeline (Auth)
GET    /api/orders/admin           - Get all orders (Admin)
POST   /api/orders/:id/return      - Create return (Auth)
```

### Payments
```
POST   /api/payments/create-intent - Create payment intent
POST   /api/payments/process       - Process payment
POST   /api/payments/validate-card - Validate card
GET    /api/payments/history       - Get payment history (Auth)
POST   /api/payments/:id/refund    - Refund payment
```

### Reviews
```
GET    /api/products/:id/reviews   - Get reviews
POST   /api/products/:id/reviews   - Create review (Auth)
PUT    /api/reviews/:id            - Update review (Auth)
DELETE /api/reviews/:id            - Delete review (Auth)
POST   /api/reviews/:id/helpful    - Mark helpful (Auth)
GET    /api/products/:id/avg-rating - Get avg rating
GET    /api/reviews/user           - Get user reviews (Auth)
```

### Admin
```
GET    /api/admin/stats            - Dashboard stats (Admin)
GET    /api/admin/users            - Get all users (Admin)
GET    /api/admin/users/:id        - Get user details (Admin)
PUT    /api/admin/users/:id/role   - Update role (Admin)
PUT    /api/admin/users/:id/suspend - Suspend user (Admin)
GET    /api/admin/vendors          - Get vendors (Admin)
POST   /api/admin/vendors/:id/approve - Approve vendor (Admin)
GET    /api/admin/orders           - Get all orders (Admin)
GET    /api/admin/reports/sales    - Sales report (Admin)
GET    /api/admin/reports/traffic  - Traffic report (Admin)
GET    /api/admin/returns          - Return requests (Admin)
POST   /api/admin/returns/:id/approve - Approve return (Admin)
```

## 🔒 Error Handling

Standard error response format:
```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE",
  "statusCode": 400
}
```

**Common Error Codes**:
- `VALIDATION_ERROR` - 400
- `UNAUTHORIZED` - 401
- `FORBIDDEN` - 403
- `NOT_FOUND` - 404
- `CONFLICT` - 409
- `SERVER_ERROR` - 500

## 💡 Best Practices

1. **Always use async/await** for API calls
2. **Handle errors** with try-catch blocks
3. **Show loading states** while fetching
4. **Cache responses** when appropriate
5. **Validate data** before sending
6. **Use request interceptors** for auth tokens
7. **Implement error boundaries** for graceful failures
8. **Log errors** for debugging
9. **Use pagination** for large datasets
10. **Debounce search** queries

---

**Version**: 2.0
**Last Updated**: March 28, 2026
