import { create } from 'zustand';

const useVendorStore = create((set, get) => ({
  vendor: null,
  vendorProducts: [],
  vendorOrders: [],
  vendorStats: {
    totalSales: 0,
    totalOrders: 0,
    totalReturns: 0,
    avgRating: 0,
    completionRate: 0
  },
  vendorPayments: [],
  vendorAnalytics: {},
  loading: false,

  // Set vendor info
  setVendor: (vendor) => set({ vendor }),

  // Fetch vendor products
  fetchVendorProducts: async (vendorId) => {
    set({ loading: true });
    // Mock API call
    set({
      vendorProducts: [
        { id: 1, name: 'Premium Headphones', price: 199, stock: 20, vendorId },
        { id: 2, name: 'Professional Microphone', price: 299, stock: 15, vendorId }
      ],
      loading: false
    });
  },

  // Fetch vendor orders
  fetchVendorOrders: async (vendorId) => {
    set({ loading: true });
    // Mock API call
    set({
      vendorOrders: [
        { id: 'ORD001', customerId: 1, total: 199, status: 'delivered', date: new Date() },
        { id: 'ORD002', customerId: 2, total: 299, status: 'processing', date: new Date() }
      ],
      loading: false
    });
  },

  // Update vendor stats
  updateVendorStats: (stats) =>
    set((state) => ({
      vendorStats: { ...state.vendorStats, ...stats }
    })),

  // Add payment record
  addPayment: (payment) =>
    set((state) => ({
      vendorPayments: [...state.vendorPayments, payment]
    })),

  // Get vendor analytics
  getAnalytics: (period = 'monthly') =>
    get().vendorAnalytics
}));

export default useVendorStore;
