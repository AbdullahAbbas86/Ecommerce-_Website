// Price and currency formatting
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(price);
};

// Calculate discount
export const calculateDiscount = (originalPrice, discountedPrice) => {
  return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
};

// Calculate tax
export const calculateTax = (price, taxRate = 0.08) => {
  return Math.round(price * taxRate * 100) / 100;
};

// Format date
export const formatDate = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(date));
};

// Format time differences
export const formatTimeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + ' years ago';
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + ' months ago';
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + ' days ago';
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + ' hours ago';
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + ' minutes ago';
  return Math.floor(seconds) + ' seconds ago';
};

// Truncate text
export const truncateText = (text, length = 100) => {
  return text.length > length ? text.substring(0, length) + '...' : text;
};

// Generate random color
export const getRandomColor = () => {
  const colors = ['bg-teal-500', 'bg-cyan-500', 'bg-blue-500', 'bg-purple-500', 'bg-pink-500'];
  return colors[Math.floor(Math.random() * colors.length)];
};

// Format product rating
export const formatRating = (rating) => {
  return Math.round(rating * 10) / 10;
};

// Calculate average rating
export const calculateAverageRating = (reviews) => {
  if (!reviews || reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
  return formatRating(sum / reviews.length);
};

// Check if product is on sale
export const isOnSale = (product) => {
  return product.discount > 0 || product.discountedPrice < product.price;
};

// Get discount percentage
export const getDiscountPercentage = (originalPrice, currentPrice) => {
  return Math.round((1 - currentPrice / originalPrice) * 100);
};

// Generate SKU
export const generateSKU = (productId, category) => {
  return `${category.substring(0, 3).toUpperCase()}-${productId}-${Date.now()}`;
};

// Format order number
export const formatOrderNumber = (orderId) => {
  return `ORD-${orderId.toString().padStart(6, '0')}`;
};

// Get order status color
export const getOrderStatusColor = (status) => {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    shipped: 'bg-cyan-100 text-cyan-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
    returned: 'bg-purple-100 text-purple-800'
  };
  return statusColors[status] || statusColors.pending;
};

// Calculate estimated delivery
export const calculateEstimatedDelivery = (shippingType = 'standard') => {
  const today = new Date();
  const days = shippingType === 'express' ? 2 : shippingType === 'standard' ? 7 : 14;
  const estimatedDate = new Date(today.setDate(today.getDate() + days));
  return estimatedDate;
};

// Get shipping cost
export const getShippingCost = (price, shippingType = 'standard') => {
  if (price > 100) return 0; // Free shipping over $100
  const costs = {
    express: 25,
    standard: 10,
    economy: 5
  };
  return costs[shippingType] || costs.standard;
};

// Highlight search query in text
export const highlightSearchQuery = (text, query) => {
  if (!query) return text;
  const regex = new RegExp(`(${query})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
};

// Group products by category
export const groupByCategory = (products) => {
  return products.reduce((groups, product) => {
    const category = product.category;
    if (!groups[category]) groups[category] = [];
    groups[category].push(product);
    return groups;
  }, {});
};

// Get best sellers
export const getBestSellers = (products, limit = 5) => {
  return products
    .sort((a, b) => (b.sales || 0) - (a.sales || 0))
    .slice(0, limit);
};

// Get featured products
export const getFeaturedProducts = (products, limit = 5) => {
  return products
    .filter(p => p.featured)
    .slice(0, limit);
};

// Send email notification (mock)
export const sendEmailNotification = (email, type, data) => {
  console.log(`Email sent to ${email}: ${type}`, data);
  // Integration point for email service
  return Promise.resolve();
};

// Generate invoice
export const generateInvoiceNumber = () => {
  return `INV-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
};

// Get payment method icon
export const getPaymentMethodIcon = (method) => {
  const icons = {
    stripe: '💳',
    paypal: '🅿️',
    apple: '🍎',
    google: '🔵',
    bank: '🏦'
  };
  return icons[method] || '💳';
};
