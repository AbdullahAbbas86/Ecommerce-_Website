import { useProductStore } from '../store/productStore';

export const useProduct = () => {
  const { 
    products, 
    currentProduct, 
    filteredProducts, 
    loading, 
    searchQuery,
    fetchAllProducts,
    getProductById,
    filterByCategory,
    searchProducts,
    checkStock,
    updateStock,
    sortProducts
  } = useProductStore();

  const getAllProducts = async () => {
    await fetchAllProducts();
  };

  const getProduct = async (id) => {
    return await getProductById(id);
  };

  const filterByCategory = (category) => {
    return products.filter(p => p.category === category);
  };

  const search = async (query) => {
    await searchProducts(query);
  };

  const isInStock = (productId, quantity = 1) => {
    return checkStock(productId, quantity);
  };

  const updateProductStock = (productId, quantity) => {
    updateStock(productId, quantity);
  };

  const sortBy = (option) => {
    sortProducts(option);
  };

  const getRelatedProducts = (productId, limit = 4) => {
    const product = products.find(p => p.id === productId);
    if (!product) return [];
    
    return products
      .filter(p => p.category === product.category && p.id !== productId)
      .slice(0, limit);
  };

  const getFeaturedProducts = (limit = 5) => {
    return products.filter(p => p.featured).slice(0, limit);
  };

  const getProductsByCategory = (category) => {
    return products.filter(p => p.category === category);
  };

  const getProductsByPriceRange = (min, max) => {
    return products.filter(p => p.price >= min && p.price <= max);
  };

  const searchByName = (query) => {
    return products.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase())
    );
  };

  return {
    products,
    currentProduct,
    filteredProducts,
    loading,
    searchQuery,
    getAllProducts,
    getProduct,
    filterByCategory,
    search,
    isInStock,
    updateProductStock,
    sortBy,
    getRelatedProducts,
    getFeaturedProducts,
    getProductsByCategory,
    getProductsByPriceRange,
    searchByName
  };
};

export default useProduct;
