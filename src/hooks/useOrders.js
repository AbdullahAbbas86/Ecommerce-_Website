import { useOrderStore } from '../store/orderStore';

export const useOrders = () => {
  const {
    orders,
    currentOrder,
    orderTracking,
    orderStats,
    loading,
    createOrder,
    fetchUserOrders,
    getOrderDetails,
    trackOrder,
    updateOrderStatus,
    cancelOrder,
    fetchAllOrders,
    fetchOrderStats
  } = useOrderStore();

  const placeOrder = async (userId, items, shippingAddress, paymentInfo) => {
    return await createOrder(userId, items, shippingAddress, paymentInfo);
  };

  const getUserOrders = async (userId) => {
    return await fetchUserOrders(userId);
  };

  const getOrder = async (orderId) => {
    return await getOrderDetails(orderId);
  };

  const trackOrderStatus = async (orderId) => {
    return await trackOrder(orderId);
  };

  const updateStatus = async (orderId, status) => {
    return await updateOrderStatus(orderId, status);
  };

  const cancelOrderRequest = async (orderId) => {
    return await cancelOrder(orderId);
  };

  const getAllOrders = async () => {
    return await fetchAllOrders();
  };

  const getStats = async () => {
    return await fetchOrderStats();
  };

  const getOrderCount = () => {
    return orders.length;
  };

  const getTotalOrderValue = () => {
    return orders.reduce((sum, order) => sum + order.total, 0);
  };

  const getPendingOrders = () => {
    return orders.filter(o => o.status === 'pending' || o.status === 'processing');
  };

  const getCompletedOrders = () => {
    return orders.filter(o => o.status === 'delivered');
  };

  const getCancelledOrders = () => {
    return orders.filter(o => o.status === 'cancelled');
  };

  return {
    orders,
    currentOrder,
    orderTracking,
    orderStats,
    loading,
    placeOrder,
    getUserOrders,
    getOrder,
    trackOrderStatus,
    updateStatus,
    cancelOrderRequest,
    getAllOrders,
    getStats,
    getOrderCount,
    getTotalOrderValue,
    getPendingOrders,
    getCompletedOrders,
    getCancelledOrders
  };
};

export default useOrders;
