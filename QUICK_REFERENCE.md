# ECOM Quick Reference Guide

Quick lookup for commonly used functions, hooks, and components.

## 🎯 Custom Hooks

### useAuth - Authentication & Authorization
```javascript
import { useAuth } from '@/hooks/useAuth';

function Component() {
  const auth = useAuth();
  
  // Get current user
  const user = auth.user;
  
  // Check user role
  if (auth.isAdmin()) { }        // Is admin
  if (auth.isVendor()) { }       // Is vendor
  if (auth.isUser()) { }         // Is regular user
  
  // Check permissions
  if (auth.canViewDashboard()) { }      // Can access dashboard
  if (auth.canManageProducts()) { }     // Can manage products
  if (auth.canManageOrders()) { }       // Can manage orders
  if (auth.canViewAnalytics()) { }      // Can view analytics
}
```

### useCart - Shopping Cart Operations
```javascript
import { useCart } from '@/hooks/useCart';

function Component() {
  const cart = useCart();
  
  // Add item (auto-triggers notification)
  cart.addItem({ id: 1, name: 'Product', price: 99.99, quantity: 1 });
  
  // Update item
  cart.updateItem(productId, { quantity: 2 });
  
  // Remove item
  cart.removeItem(productId);
  
  // Get information
  const count = cart.getItemCount();      // Total items
  const total = cart.getTotalPrice();     // Total price
  const isEmpty = cart.isEmpty();         // Check if empty
  const has = cart.hasItem(productId);    // Check if has item
  
  // Get all items
  const items = cart.items;
  
  // Clear cart
  cart.clearCart();
}
```

### useProduct - Product Management
```javascript
import { useProduct } from '@/hooks/useProduct';

function Component() {
  const product = useProduct();
  
  // Get products
  const featured = product.getFeaturedProducts();
  const byCategory = product.getProductsByCategory('electronics');
  const byPrice = product.getProductsByPriceRange(0, 500);
  const related = product.getRelatedProducts(categoryId);
  
  // Search
  const results = product.searchByName('laptop');
  
  // Get all products
  const all = product.products;
}
```

### useOrders - Order Management
```javascript
import { useOrders } from '@/hooks/useOrders';

function Component() {
  const orders = useOrders();
  
  // Place order
  const order = await orders.placeOrder({
    items: cartItems,
    shippingAddress: address,
    paymentMethod: 'stripe'
  });
  
  // Track order
  const status = orders.trackOrderStatus(orderId);
  
  // Update status
  orders.updateStatus(orderId, 'shipped');
  
  // Get orders
  const pending = orders.getPendingOrders();
  const completed = orders.getCompletedOrders();
  const cancelled = orders.getCancelledOrders();
  const all = orders.orders;
  
  // Get info
  const count = orders.getOrderCount();
  const total = orders.getTotalOrderValue();
}
```

## 📦 Store Hooks

### useAuthStore - Authentication State
```javascript
import { useAuthStore } from '@/store/authStore';

const auth = useAuthStore();

// Properties
auth.user;              // Current user object
auth.isAuthenticated;   // Boolean
auth.token;            // Auth token
auth.role;             // User role

// Methods
auth.login(email, password, role);
auth.register(userData);
auth.logout();
auth.updateProfile(updates);
auth.resetPassword(email);
```

### useCartStore - Cart State
```javascript
import { useCartStore } from '@/store/cartStore';

const cart = useCartStore();

// Properties
cart.items;            // Cart items array
cart.total;            // Total price
cart.couponCode;       // Applied coupon
cart.discount;         // Discount amount

// Methods
cart.addItem(product);
cart.removeItem(id);
cart.updateQuantity(id, quantity);
cart.applyCoupon(code);
cart.clearCart();
```

### useProductStore - Products State
```javascript
import { useProductStore } from '@/store/productStore';

const products = useProductStore();

// Properties
products.products;     // All products
products.loading;      // Loading state
products.filters;      // Active filters

// Methods
products.setProducts(items);
products.setFilter(filterType, value);
products.searchProducts(query);
products.sortProducts(sortType);
```

### useOrderStore - Orders State
```javascript
import { useOrderStore } from '@/store/orderStore';

const orders = useOrderStore();

// Properties
orders.orders;         // All orders
orders.currentOrder;   // Current order
orders.loading;        // Loading state

// Methods
orders.createOrder(orderData);
orders.getOrderById(id);
orders.updateOrderStatus(id, status);
```

### useReviewStore - Reviews State
```javascript
import { useReviewStore } from '@/store/reviewStore';

const reviews = useReviewStore();

// Methods
reviews.addReview(productId, review);
reviews.updateReview(reviewId, updates);
reviews.deleteReview(reviewId);
reviews.getRating(productId);
```

### useWishlistStore - Wishlist State
```javascript
import { useWishlistStore } from '@/store/wishlistStore';

const wishlist = useWishlistStore();

// Methods
wishlist.addToWishlist(product);
wishlist.removeFromWishlist(id);
wishlist.toggleWishlist(id);
wishlist.isInWishlist(id);
wishlist.getWishlistCount();
wishlist.moveToCart(id);
wishlist.clearWishlist();
```

### useNotificationStore - Notifications State
```javascript
import { useNotificationStore } from '@/store/notificationStore';

const notifications = useNotificationStore();

// Methods
notifications.addNotification({
  type: 'success',      // success, info, warning, error, order, payment, shipping, return
  message: 'Text',
  duration: 3000        // Auto-dismiss in ms (0 = manual)
});

notifications.markAsRead(id);
notifications.markAllAsRead();
notifications.removeNotification(id);
notifications.clearAll();
```

### useRefundStore - Returns & Refunds State
```javascript
import { useRefundStore } from '@/store/refundStore';

const refunds = useRefundStore();

// Methods
refunds.createReturnRequest({
  orderId: 1,
  reason: 'defective',
  comments: 'Broken screen'
});

refunds.approveReturn(requestId);
refunds.rejectReturn(requestId);
refunds.processRefund(orderId, amount);
refunds.getRefundStatus(orderId);
refunds.getReturnHistory(userId);
```

### useVendorStore - Vendor Dashboard State
```javascript
import { useVendorStore } from '@/store/vendorStore';

const vendor = useVendorStore();

// Methods
vendor.fetchVendorProducts(vendorId);
vendor.fetchVendorOrders(vendorId);
vendor.updateVendorStats(vendorId);
vendor.addPayment(vendorId, amount);
vendor.getAnalytics(vendorId);
```

### useInventoryStore - Stock Management State
```javascript
import { useInventoryStore } from '@/store/inventoryStore';

const inventory = useInventoryStore();

// Methods
inventory.updateInventory(productId, quantity);
inventory.getStock(productId);
inventory.isInStock(productId);
inventory.getLowStockItems();
inventory.setStockThreshold(threshold);
inventory.bulkUpdateInventory(updates);
```

### useAnalyticsStore - Analytics State
```javascript
import { useAnalyticsStore } from '@/store/analyticsStore';

const analytics = useAnalyticsStore();

// Methods
analytics.trackPageView(pageName);
analytics.trackConversion(amount);
analytics.getSalesReport(period);      // 'daily', 'weekly', 'monthly'
analytics.getTrafficReport();
analytics.getCustomerInsights();
analytics.getProductPerformance();
analytics.updateDashboardMetrics();
```

## 🛠️ Utility Functions

### Helpers - Formatting & Calculations
```javascript
import {
  formatPrice,           // $99.99
  calculateTax,          // Tax amount
  formatDate,            // Mar 28, 2026
  formatTimeAgo,         // 2 hours ago
  getShippingCost,       // Shipping cost
  calculateDiscount,     // Discount amount
  getOrderStatusColor,   // Color code for status
  calculateAverageRating,// Average rating
  isOnSale,              // On sale?
  groupByCategory,       // Group products
  getBestSellers,        // Top products
  getFeaturedProducts,   // Featured items
  generateInvoiceNumber  // Invoice #
} from '@/utils/helpers';

// Usage
const price = formatPrice(99.99);           // "$99.99"
const tax = calculateTax(100, 0.08);        // 8
const date = formatDate(new Date());        // "Mar 28, 2026"
const ago = formatTimeAgo(yesterday);       // "1 day ago"
const shipping = getShippingCost(50, 'express');  // 25
const discount = calculateDiscount(100, 10); // 10
const color = getOrderStatusColor('shipped'); // "blue-500"
const rating = calculateAverageRating([5, 4, 5]); // 4.67
```

### Validators - Form & Data Validation
```javascript
import {
  isValidEmail,
  isValidPassword,
  getPasswordStrength,
  isValidPhone,
  isValidCreditCard,
  isValidCVV,
  isValidExpiryDate,
  isValidURL,
  isValidUsername,
  isValidShippingAddress,
  isValidCouponCode,
  isValidQuantity,
  validateForm
} from '@/utils/validators';

// Validation
isValidEmail('user@example.com');           // true/false
const strength = getPasswordStrength('Sec123!'); // "weak", "medium", "strong"
isValidCreditCard('4532-1234-5678-9010');  // true/false
isValidCVV('123');                          // true/false
isValidExpiryDate('12/25');                // true/false
isValidShippingAddress(addressObj);        // true/false

// Form validation
const errors = validateForm(formData, {
  email: ['required', 'email'],
  password: ['required', 'minLength:8', 'strong'],
  phone: ['required', 'phone']
});
// Returns { email: [], password: [], phone: [...errors] }
```

### Constants - Configuration
```javascript
import {
  ORDER_STATUS,
  PAYMENT_STATUS,
  PAYMENT_METHODS,
  SHIPPING_METHODS,
  USER_ROLES,
  PRODUCT_CATEGORIES,
  COUPON_TYPES,
  RETURN_REASONS,
  API_ENDPOINTS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES
} from '@/utils/constants';

// Order statuses
ORDER_STATUS.PENDING        // 'pending'
ORDER_STATUS.CONFIRMED      // 'confirmed'
ORDER_STATUS.PROCESSING     // 'processing'
ORDER_STATUS.SHIPPED        // 'shipped'
ORDER_STATUS.DELIVERED      // 'delivered'
ORDER_STATUS.CANCELLED      // 'cancelled'
ORDER_STATUS.RETURNED       // 'returned'
ORDER_STATUS.REFUNDED       // 'refunded'

// Payment methods
PAYMENT_METHODS.CREDIT_CARD    // 'credit_card'
PAYMENT_METHODS.PAYPAL         // 'paypal'
PAYMENT_METHODS.APPLE_PAY      // 'apple_pay'
PAYMENT_METHODS.GOOGLE_PAY     // 'google_pay'

// Shipping methods
SHIPPING_METHODS.standard      // { days: 5, cost: 10 }
SHIPPING_METHODS.express       // { days: 2, cost: 25 }
SHIPPING_METHODS.overnight     // { days: 1, cost: 50 }
SHIPPING_METHODS.economy       // { days: 10, cost: 5 }

// User roles
USER_ROLES.USER               // 'user'
USER_ROLES.ADMIN              // 'admin'
USER_ROLES.VENDOR             // 'vendor'
USER_ROLES.SUPERADMIN         // 'superadmin'

// API routes
API_ENDPOINTS.PRODUCTS_LIST        // '/api/products'
API_ENDPOINTS.CREATE_ORDER         // '/api/orders'
API_ENDPOINTS.GET_USER_ORDERS      // '/api/orders/user'
```

## 🧩 Common Patterns

### Add Item to Cart with Validation
```javascript
function addToCart(product) {
  const { addItem } = useCart();
  const { isInStock } = useInventoryStore();
  
  if (!isInStock(product.id)) {
    addNotification({
      type: 'error',
      message: 'Product out of stock'
    });
    return;
  }
  
  addItem(product);
}
```

### Place Order with Validation
```javascript
async function checkout() {
  const { items } = useCartStore();
  const { placeOrder } = useOrders();
  
  // Validate
  if (items.length === 0) {
    addNotification({
      type: 'error',
      message: 'Cart is empty'
    });
    return;
  }
  
  // Place order
  try {
    const order = await placeOrder({
      items,
      shippingAddress,
      paymentMethod: 'stripe'
    });
    
    addNotification({
      type: 'success',
      message: `Order ${order.id} placed successfully!`
    });
  } catch (error) {
    addNotification({
      type: 'error',
      message: error.message
    });
  }
}
```

### Protected Route (Admin Only)
```javascript
import { useAuth } from '@/hooks/useAuth';
import { Navigate } from 'react-router-dom';

function AdminPanel() {
  const { isAdmin } = useAuth();
  
  if (!isAdmin()) {
    return <Navigate to="/login" />;
  }
  
  return <div>Admin Content</div>;
}
```

### Format Price with Currency
```javascript
import { formatPrice } from '@/utils/helpers';

function ProductCard({ product }) {
  return (
    <div>
      <h3>{product.name}</h3>
      <p className="text-xl font-bold">
        {formatPrice(product.price)}
      </p>
    </div>
  );
}
```

### Calculate Order Total
```javascript
import { calculateTax, calculateDiscount } from '@/utils/helpers';

function OrderSummary({ items, coupon }) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = calculateDiscount(subtotal, coupon?.percentage || 0);
  const tax = calculateTax(subtotal - discount, 0.08);
  const total = subtotal - discount + tax;
  
  return (
    <div>
      <p>Subtotal: ${subtotal.toFixed(2)}</p>
      <p>Discount: -${discount.toFixed(2)}</p>
      <p>Tax: ${tax.toFixed(2)}</p>
      <p className="text-2xl font-bold">Total: ${total.toFixed(2)}</p>
    </div>
  );
}
```

### Validate Form Before Submit
```javascript
import { validateForm } from '@/utils/validators';

function LoginForm() {
  const [data, setData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const errors = validateForm(data, {
      email: ['required', 'email'],
      password: ['required', 'minLength:6']
    });
    
    if (Object.values(errors).some(e => e.length > 0)) {
      setErrors(errors);
      return;
    }
    
    // Submit form
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={data.email}
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />
      {errors.email && <span>{errors.email[0]}</span>}
      
      <input
        type="password"
        value={data.password}
        onChange={(e) => setData({ ...data, password: e.target.value })}
      />
      {errors.password && <span>{errors.password[0]}</span>}
      
      <button type="submit">Login</button>
    </form>
  );
}
```

### Check Notification Count
```javascript
import { useNotificationStore } from '@/store/notificationStore';

function NotificationBell() {
  const { notifications } = useNotificationStore();
  const unread = notifications.filter(n => !n.read).length;
  
  return (
    <button>
      🔔
      {unread > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
          {unread}
        </span>
      )}
    </button>
  );
}
```

## 📝 Common Tasks

### Display Loading State
```javascript
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

function Products() {
  const { products, loading } = useProductStore();
  
  if (loading) return <LoadingSpinner />;
  
  return <div>{/* render products */}</div>;
}
```

### Display Error Message
```javascript
function Component() {
  const [error, setError] = useState(null);
  
  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded">
        {error}
      </div>
    );
  }
}
```

### Format Date in Template
```javascript
import { formatDate } from '@/utils/helpers';

function Order({ order }) {
  return (
    <p>Ordered: {formatDate(new Date(order.createdAt))}</p>
  );
}
```

### Check Stock Status
```javascript
import { useInventoryStore } from '@/store/inventoryStore';

function ProductCard({ product }) {
  const { isInStock, getStock } = useInventoryStore();
  const inStock = isInStock(product.id);
  const stock = getStock(product.id);
  
  return (
    <button disabled={!inStock}>
      {inStock ? `Buy (${stock} left)` : 'Out of Stock'}
    </button>
  );
}
```

## 🎨 Tailwind Classes Quick Reference

### Colors
```
Primary: slate-900, slate-800, slate-700
Accent: teal-500, cyan-500, teal-400
Success: green-500, green-400
Warning: orange-500, orange-400
Danger: red-500, red-400, pink-500
```

### Common Classes
```
px-4 py-2         // Padding
m-4 mx-auto       // Margin
text-sm text-lg   // Text sizes
font-bold         // Font weight
rounded-lg        // Border radius
shadow-md         // Shadow
border border-gray-300  // Border
bg-slate-900      // Background
text-white        // Text color
hover:bg-slate-800     // Hover state
disabled:opacity-50    // Disabled state
```

---

**Quick Links**:
- Full Features: `FEATURES.md`
- Implementation Guide: `IMPLEMENTATION_GUIDE.md`
- Source Code: `src/`

**Last Updated**: March 28, 2026
