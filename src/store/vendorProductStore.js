import { create } from 'zustand';

export const useVendorProductStore = create((set, get) => ({
  vendorProducts: [],
  categories: [
    { name: 'Electronics', subcategories: ['Headphones', 'Cables', 'Webcams', 'Power Banks'] },
    { name: 'Accessories', subcategories: ['Phone Accessories', 'Computer Accessories', 'Smart Devices'] },
    { name: 'Peripherals', subcategories: ['Keyboards', 'Mice', 'Monitors', 'Speakers'] },
    { name: 'Storage', subcategories: ['USB Drives', 'External HDDs', 'Memory Cards'] }
  ],

  // Add a new product
  addProduct: (product) => {
    set(state => ({
      vendorProducts: [...state.vendorProducts, { ...product, id: Date.now() }]
    }));
  },

  // Add a new category
  addCategory: (categoryName, subcategories = []) => {
    set(state => {
      const categoryExists = state.categories.some(c => c.name.toLowerCase() === categoryName.toLowerCase());
      if (categoryExists) {
        return state;
      }
      return {
        categories: [...state.categories, { name: categoryName, subcategories }]
      };
    });
  },

  // Add a subcategory to existing category
  addSubcategory: (categoryName, subcategoryName) => {
    set(state => ({
      categories: state.categories.map(cat => 
        cat.name === categoryName && !cat.subcategories.includes(subcategoryName)
          ? { ...cat, subcategories: [...cat.subcategories, subcategoryName] }
          : cat
      )
    }));
  },

  // Get all categories
  getCategories: () => get().categories,

  // Get subcategories for a category
  getSubcategories: (categoryName) => {
    const category = get().categories.find(c => c.name === categoryName);
    return category ? category.subcategories : [];
  },

  // Get vendor products
  getVendorProducts: () => get().vendorProducts,

  // Get products by vendor ID
  getProductsByVendorId: (vendorId) => {
    return get().vendorProducts.filter(p => p.vendorId === vendorId);
  },

  // Get products by category
  getProductsByCategory: (categoryName) => {
    return get().vendorProducts.filter(p => p.category === categoryName);
  },

  // Update product
  updateProduct: (productId, updatedProduct) => {
    set(state => ({
      vendorProducts: state.vendorProducts.map(p => 
        p.id === productId ? { ...p, ...updatedProduct } : p
      )
    }));
  },

  // Delete product
  deleteProduct: (productId) => {
    set(state => ({
      vendorProducts: state.vendorProducts.filter(p => p.id !== productId)
    }));
  }
}));
