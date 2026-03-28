import { create } from 'zustand';

const useWishlistStore = create((set, get) => ({
  wishlistItems: [],
  
  // Add to wishlist
  addToWishlist: (product) =>
    set((state) => {
      const exists = state.wishlistItems.find(item => item.id === product.id);
      if (exists) {
        return state; // Already in wishlist
      }
      return {
        wishlistItems: [...state.wishlistItems, { ...product, addedAt: new Date() }]
      };
    }),
  
  // Remove from wishlist
  removeFromWishlist: (productId) =>
    set((state) => ({
      wishlistItems: state.wishlistItems.filter(item => item.id !== productId)
    })),
  
  // Toggle wishlist
  toggleWishlist: (product) =>
    set((state) => {
      const exists = state.wishlistItems.find(item => item.id === product.id);
      if (exists) {
        return {
          wishlistItems: state.wishlistItems.filter(item => item.id !== product.id)
        };
      }
      return {
        wishlistItems: [...state.wishlistItems, { ...product, addedAt: new Date() }]
      };
    }),
  
  // Check if in wishlist
  isInWishlist: (productId) =>
    get().wishlistItems.some(item => item.id === productId),
  
  // Get wishlist count
  getWishlistCount: () =>
    get().wishlistItems.length,
  
  // Clear wishlist
  clearWishlist: () =>
    set({ wishlistItems: [] }),
  
  // Move to cart (from wishlist)
  moveToCart: (productId) =>
    set((state) => ({
      wishlistItems: state.wishlistItems.filter(item => item.id !== productId)
    }))
}));

export default useWishlistStore;
