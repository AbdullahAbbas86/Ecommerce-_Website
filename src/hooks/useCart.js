import { useCartStore } from '../store/cartStore';
import { useNotificationStore } from '../store/notificationStore';

export const useCart = () => {
  const { cartItems, totalPrice, addToCart, removeFromCart, updateQuantity, calculateTotal, clearCart } = useCartStore();
  const addNotification = useNotificationStore((state) => state.addNotification);

  const addItem = (product, quantity = 1) => {
    addToCart({ ...product, quantity });
    addNotification({
      type: 'success',
      title: 'Added to Cart',
      message: `${product.name} added to your cart`
    });
  };

  const removeItem = (productId) => {
    removeFromCart(productId);
  };

  const updateItem = (productId, quantity) => {
    if (quantity <= 0) {
      removeItem(productId);
    } else {
      updateQuantity(productId, quantity);
    }
  };

  const getTotal = () => {
    return calculateTotal();
  };

  const getItemCount = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  const isEmpty = () => {
    return cartItems.length === 0;
  };

  const hasItem = (productId) => {
    return cartItems.some(item => item.id === productId);
  };

  return {
    cartItems,
    totalPrice: getTotal(),
    addItem,
    removeItem,
    updateItem,
    clearCart,
    getTotal,
    getItemCount,
    isEmpty,
    hasItem
  };
};

export default useCart;
