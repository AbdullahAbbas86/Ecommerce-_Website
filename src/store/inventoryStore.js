import { create } from 'zustand';

const useInventoryStore = create((set, get) => ({
  inventory: {},
  lowStockAlerts: [],
  stockThreshold: 5, // Alert when stock below this

  // Update inventory for product
  updateInventory: (productId, quantity) =>
    set((state) => {
      const updated = { ...state.inventory, [productId]: quantity };
      const alerts = Object.entries(updated)
        .filter(([, qty]) => qty < state.stockThreshold)
        .map(([id]) => id);
      return { inventory: updated, lowStockAlerts: alerts };
    }),

  // Get stock for product
  getStock: (productId) =>
    get().inventory[productId] || 0,

  // Check if in stock
  isInStock: (productId, quantity = 1) =>
    get().getStock(productId) >= quantity,

  // Get low stock items
  getLowStockItems: () => {
    const state = get();
    return state.lowStockAlerts;
  },

  // Set stock threshold
  setStockThreshold: (threshold) =>
    set({ stockThreshold: threshold }),

  // Bulk update inventory
  bulkUpdateInventory: (inventoryMap) =>
    set((state) => {
      const updated = { ...state.inventory, ...inventoryMap };
      const alerts = Object.entries(updated)
        .filter(([, qty]) => qty < state.stockThreshold)
        .map(([id]) => id);
      return { inventory: updated, lowStockAlerts: alerts };
    })
}));

export default useInventoryStore;
