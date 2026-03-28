import { create } from 'zustand';

const useAnalyticsStore = create((set, get) => ({
  analytics: {
    dashboard: {
      totalRevenue: 0,
      totalOrders: 0,
      averageOrderValue: 0,
      conversionRate: 0,
      topProducts: [],
      topCategories: [],
      customerAcquisition: 0,
      customerRetention: 0
    },
    sales: [],
    traffic: [],
    customers: [],
    products: []
  },

  // Track page view
  trackPageView: (page) =>
    set((state) => ({
      analytics: {
        ...state.analytics,
        traffic: [...state.analytics.traffic, { page, timestamp: new Date() }]
      }
    })),

  // Track conversion
  trackConversion: (conversionType, data) =>
    set((state) => ({
      analytics: {
        ...state.analytics,
        sales: [...state.analytics.sales, { type: conversionType, ...data, timestamp: new Date() }]
      }
    })),

  // Get sales report
  getSalesReport: (startDate, endDate) => {
    const state = get();
    return state.analytics.sales.filter(
      s => s.timestamp >= startDate && s.timestamp <= endDate
    );
  },

  // Get traffic report
  getTrafficReport: (period = 'daily') =>
    get().analytics.traffic,

  // Get customer insights
  getCustomerInsights: () =>
    get().analytics.dashboard,

  // Get product performance
  getProductPerformance: () =>
    get().analytics.products,

  // Update dashboard metrics
  updateDashboardMetrics: (metrics) =>
    set((state) => ({
      analytics: {
        ...state.analytics,
        dashboard: { ...state.analytics.dashboard, ...metrics }
      }
    }))
}));

export default useAnalyticsStore;
