import { create } from 'zustand';
import { orderService } from '../services/orders';

export const useOrderStore = create((set, get) => ({
  orders: [],
  currentOrder: null,
  orderTracking: null,
  orderStats: null,
  loading: false,

  // Create new order
  createOrder: async (userId, items, shippingAddress, paymentInfo) => {
    set({ loading: true });
    try {
      const order = await orderService.createOrder(userId, items, shippingAddress, paymentInfo);
      set(state => ({
        orders: [order, ...state.orders],
        currentOrder: order,
        loading: false
      }));
      return order;
    } catch (error) {
      console.error('Failed to create order:', error);
      set({ loading: false });
      throw error;
    }
  },

  // Fetch user orders
  fetchUserOrders: async (userId) => {
    set({ loading: true });
    try {
      const orders = await orderService.getUserOrders(userId);
      set({ orders, loading: false });
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      set({ loading: false });
    }
  },

  // Get order details
  getOrderDetails: async (orderId) => {
    set({ loading: true });
    try {
      const order = await orderService.getOrderDetails(orderId);
      set({ currentOrder: order, loading: false });
      return order;
    } catch (error) {
      console.error('Failed to fetch order:', error);
      set({ loading: false });
    }
  },

  // Track order
  trackOrder: async (orderId) => {
    try {
      const tracking = await orderService.getOrderTracking(orderId);
      set({ orderTracking: tracking });
      return tracking;
    } catch (error) {
      console.error('Failed to track order:', error);
    }
  },

  // Update order status (admin)
  updateOrderStatus: async (orderId, newStatus) => {
    try {
      const updatedOrder = await orderService.updateOrderStatus(orderId, newStatus);
      set(state => ({
        orders: state.orders.map(o => o.id === orderId ? updatedOrder : o),
        currentOrder: state.currentOrder?.id === orderId ? updatedOrder : state.currentOrder
      }));
      return updatedOrder;
    } catch (error) {
      console.error('Failed to update order:', error);
    }
  },

  // Cancel order
  cancelOrder: async (orderId) => {
    try {
      const result = await orderService.cancelOrder(orderId);
      if (result.success) {
        set(state => ({
          orders: state.orders.map(o => o.id === orderId ? result.order : o)
        }));
      }
      return result;
    } catch (error) {
      console.error('Failed to cancel order:', error);
    }
  },

  // Fetch all orders (admin)
  fetchAllOrders: async () => {
    set({ loading: true });
    try {
      const orders = await orderService.getAllOrders();
      set({ orders, loading: false });
    } catch (error) {
      console.error('Failed to fetch all orders:', error);
      set({ loading: false });
    }
  },

  // Get order statistics (admin)
  fetchOrderStats: async () => {
    try {
      const stats = await orderService.getOrderStats();
      set({ orderStats: stats });
      return stats;
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  },

  clearCurrentOrder: () => set({ currentOrder: null, orderTracking: null })
}));
