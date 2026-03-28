// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  AUTH_LOGIN: '/api/auth/login',
  AUTH_REGISTER: '/api/auth/register',
  AUTH_LOGOUT: '/api/auth/logout',
  AUTH_VERIFY: '/api/auth/verify',
  AUTH_REFRESH: '/api/auth/refresh',
  
  // Products
  PRODUCTS_LIST: '/api/products',
  PRODUCTS_DETAIL: '/api/products/:id',
  PRODUCTS_SEARCH: '/api/products/search',
  PRODUCTS_CATEGORIES: '/api/products/categories',
  PRODUCTS_FEATURED: '/api/products/featured',
  
  // Cart
  CART_ADD: '/api/cart/add',
  CART_REMOVE: '/api/cart/remove',
  CART_UPDATE: '/api/cart/update',
  CART_CLEAR: '/api/cart/clear',
  CART_GET: '/api/cart',
  
  // Orders
  ORDERS_CREATE: '/api/orders',
  ORDERS_LIST: '/api/orders',
  ORDERS_DETAIL: '/api/orders/:id',
  ORDERS_TRACK: '/api/orders/:id/track',
  ORDERS_CANCEL: '/api/orders/:id/cancel',
  
  // Reviews
  REVIEWS_LIST: '/api/reviews/:productId',
  REVIEWS_CREATE: '/api/reviews',
  REVIEWS_UPDATE: '/api/reviews/:id',
  REVIEWS_DELETE: '/api/reviews/:id',
  
  // Payments
  PAYMENT_INTENT: '/api/payments/intent',
  PAYMENT_CONFIRM: '/api/payments/confirm',
  PAYMENT_HISTORY: '/api/payments/history',
  
  // Users
  USERS_PROFILE: '/api/users/profile',
  USERS_UPDATE: '/api/users/profile',
  USERS_ADDRESSES: '/api/users/addresses',
  USERS_ADDRESSES_ADD: '/api/users/addresses/add',
  
  // Admin
  ADMIN_DASHBOARD: '/api/admin/dashboard',
  ADMIN_PRODUCTS: '/api/admin/products',
  ADMIN_ORDERS: '/api/admin/orders',
  ADMIN_USERS: '/api/admin/users',
  ADMIN_VENDORS: '/api/admin/vendors',
  ADMIN_ANALYTICS: '/api/admin/analytics'
};

// User Roles
export const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin',
  VENDOR: 'vendor',
  SUPERADMIN: 'superadmin'
};

// Order Status
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  RETURNED: 'returned',
  REFUNDED: 'refunded'
};

// Payment Status
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded'
};

// Payment Methods
export const PAYMENT_METHODS = {
  CREDIT_CARD: 'credit_card',
  DEBIT_CARD: 'debit_card',
  PAYPAL: 'paypal',
  APPLE_PAY: 'apple_pay',
  GOOGLE_PAY: 'google_pay',
  BANK_TRANSFER: 'bank_transfer'
};

// Shipping Methods
export const SHIPPING_METHODS = {
  STANDARD: { id: 'standard', name: 'Standard Shipping', days: 5, cost: 10 },
  EXPRESS: { id: 'express', name: 'Express Shipping', days: 2, cost: 25 },
  OVERNIGHT: { id: 'overnight', name: 'Overnight Shipping', days: 1, cost: 50 },
  ECONOMY: { id: 'economy', name: 'Economy Shipping', days: 10, cost: 5 }
};

// Categories
export const PRODUCT_CATEGORIES = [
  { id: 1, name: 'Electronics', icon: '📱' },
  { id: 2, name: 'Accessories', icon: '🎧' },
  { id: 3, name: 'Peripherals', icon: '⌨️' },
  { id: 4, name: 'Storage', icon: '💾' },
  { id: 5, name: 'Audio', icon: '🔊' },
  { id: 6, name: 'Video', icon: '📹' },
  { id: 7, name: 'Networking', icon: '🌐' },
  { id: 8, name: 'Power', icon: '🔌' }
];

// Coupon Types
export const COUPON_TYPES = {
  PERCENTAGE: 'percentage',
  FIXED_AMOUNT: 'fixed_amount',
  FREE_SHIPPING: 'free_shipping',
  BUY_ONE_GET_ONE: 'bogo'
};

// Return Reasons
export const RETURN_REASONS = [
  'Defective/Not Working',
  'Not As Described',
  'Wrong Item Received',
  'Changed Mind',
  'Better Price Found Elsewhere',
  'No Longer Needed',
  'Arrived Too Late',
  'Damaged in Shipping'
];

// Review Categories
export const REVIEW_CATEGORIES = [
  'Quality',
  'Value for Money',
  'Delivery Experience',
  'Customer Service',
  'Product Accuracy'
];

// Notification Types
export const NOTIFICATION_TYPES = {
  ORDER_PLACED: 'order_placed',
  ORDER_SHIPPED: 'order_shipped',
  ORDER_DELIVERED: 'order_delivered',
  RETURN_APPROVED: 'return_approved',
  REFUND_ISSUED: 'refund_issued',
  NEW_PRODUCT: 'new_product',
  SALE: 'sale',
  RESTOCK: 'restock'
};

// Error Messages
export const ERROR_MESSAGES = {
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PASSWORD: 'Password must contain at least 8 characters, 1 uppercase, 1 lowercase, 1 number, and 1 special character',
  INVALID_PHONE: 'Please enter a valid phone number',
  INVALID_CARD: 'Please enter a valid card number',
  INVALID_CVV: 'Please enter a valid CVV (3-4 digits)',
  INVALID_EXPIRY: 'Card has expired or invalid expiry date',
  REQUIRED_FIELD: 'This field is required',
  MINIMUM_LENGTH: 'Minimum {count} characters required',
  MAXIMUM_LENGTH: 'Maximum {count} characters allowed',
  INVALID_COUPON: 'Invalid or expired coupon code',
  OUT_OF_STOCK: 'Product is out of stock',
  INVALID_QUANTITY: 'Invalid quantity. Please enter a valid number.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.'
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Logged in successfully',
  REGISTRATION_SUCCESS: 'Account created successfully',
  PRODUCT_ADDED: 'Product added to cart',
  COUPON_APPLIED: 'Coupon code applied successfully',
  ORDER_PLACED: 'Order placed successfully',
  REVIEW_POSTED: 'Review posted successfully',
  PROFILE_UPDATED: 'Profile updated successfully',
  ADDRESS_ADDED: 'Address added successfully',
  PAYMENT_SUCCESS: 'Payment processed successfully'
};

// Sort Options
export const SORT_OPTIONS = [
  { value: 'popularity', label: 'Popularity' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest First' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'discount', label: 'Best Discount' }
];

// Price Ranges
export const PRICE_RANGES = [
  { min: 0, max: 50, label: 'Under $50' },
  { min: 50, max: 150, label: '$50 - $150' },
  { min: 150, max: 500, label: '$150 - $500' },
  { min: 500, max: 1000, label: '$500 - $1000' },
  { min: 1000, max: Infinity, label: 'Above $1000' }
];

// Configuration
export const CONFIG = {
  STRIPE_PUBLIC_KEY: process.env.REACT_APP_STRIPE_PUBLIC_KEY || 'pk_test_demo',
  PAYPAL_CLIENT_ID: process.env.REACT_APP_PAYPAL_CLIENT_ID || '',
  API_BASE_URL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api',
  ITEMS_PER_PAGE: 12,
  TAX_RATE: 0.08,
  CURRENCY: 'USD',
  COUNTRY_CODE: 'US'
};

// Time Constants (in ms)
export const TIME_CONSTANTS = {
  ONE_HOUR: 60 * 60 * 1000,
  ONE_DAY: 24 * 60 * 60 * 1000,
  ONE_WEEK: 7 * 24 * 60 * 60 * 1000,
  ONE_MONTH: 30 * 24 * 60 * 60 * 1000
};

export default {
  API_ENDPOINTS,
  USER_ROLES,
  ORDER_STATUS,
  PAYMENT_STATUS,
  PAYMENT_METHODS,
  SHIPPING_METHODS,
  PRODUCT_CATEGORIES,
  COUPON_TYPES,
  RETURN_REASONS,
  REVIEW_CATEGORIES,
  NOTIFICATION_TYPES,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  SORT_OPTIONS,
  PRICE_RANGES,
  CONFIG,
  TIME_CONSTANTS
};
