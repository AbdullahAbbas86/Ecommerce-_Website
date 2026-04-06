import { create } from 'zustand';
import { productService } from '../services/products';

export const useProductStore = create((set, get) => ({
  products: [],
  currentProduct: null,
  filteredProducts: [],
  loading: false,
  searchQuery: '',

  // Fetch all products
  fetchAllProducts: async () => {
    set({ loading: true });
    try {
      const products = await productService.getAllProducts();
      set({ products, filteredProducts: products, loading: false });
    } catch (error) {
      console.error('Failed to fetch products:', error);
      set({ loading: false });
    }
  },

  // Get featured products
  fetchFeaturedProducts: async () => {
    set({ loading: true });
    try {
      const featured = await productService.getFeaturedProducts();
      set({ loading: false });
      return featured;
    } catch (error) {
      console.error('Failed to fetch featured:', error);
      set({ loading: false });
    }
  },

  // Get product by ID
  getProductById: async (id) => {
    set({ loading: true });
    try {
      const product = await productService.getProductById(id);
      set({ currentProduct: product, loading: false });
      return product;
    } catch (error) {
      console.error('Failed to fetch product:', error);
      set({ loading: false });
    }
  },

  // Filter by category
  filterByCategory: async (category) => {
    set({ loading: true });
    try {
      const filtered = await productService.getProductsByCategory(category);
      set({ filteredProducts: filtered, loading: false });
    } catch (error) {
      console.error('Failed to filter:', error);
      set({ loading: false });
    }
  },

  // Filter by subcategory
  filterBySubcategory: async (category, subcategory) => {
    set({ loading: true });
    try {
      const filtered = await productService.getProductsBySubcategory(category, subcategory);
      set({ filteredProducts: filtered, loading: false });
    } catch (error) {
      console.error('Failed to filter by subcategory:', error);
      set({ loading: false });
    }
  },

  // Search products
  searchProducts: async (query) => {
    set({ loading: true, searchQuery: query });
    try {
      const results = await productService.searchProducts(query);
      set({ filteredProducts: results, loading: false });
    } catch (error) {
      console.error('Failed to search:', error);
      set({ loading: false });
    }
  },

  // Check stock
  checkStock: async (productId, quantity) => {
    try {
      return await productService.checkStock(productId, quantity);
    } catch (error) {
      console.error('Failed to check stock:', error);
      return false;
    }
  },

  // Update stock (after purchase)
  updateStock: async (productId, quantity) => {
    try {
      const updated = await productService.updateStock(productId, quantity);
      set(state => ({
        products: state.products.map(p =>
          p.id === productId ? updated : p
        ),
        currentProduct: state.currentProduct?.id === productId ? updated : state.currentProduct
      }));
      return updated;
    } catch (error) {
      console.error('Failed to update stock:', error);
    }
  },

  // Sort products
  sortProducts: (sortBy) => {
    set(state => {
      const sorted = [...state.filteredProducts];
      switch (sortBy) {
        case 'price-low':
          sorted.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          sorted.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          sorted.sort((a, b) => b.rating - a.rating);
          break;
        case 'newest':
          sorted.reverse();
          break;
        default:
          break;
      }
      return { filteredProducts: sorted };
    });
  },

  // Filter by price
  filterByPrice: (minPrice, maxPrice) => {
    set(state => {
      const filtered = state.products.filter(p =>
        p.price >= minPrice && p.price <= maxPrice
      );
      return { filteredProducts: filtered };
    });
  },

  // Filter by rating
  filterByRating: (minRating) => {
    set(state => {
      const filtered = state.products.filter(p => p.rating >= minRating);
      return { filteredProducts: filtered };
    });
  },

  clearCurrentProduct: () => set({ currentProduct: null })
}));
