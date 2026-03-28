import { create } from 'zustand';
import { reviewService } from '../services/reviews';

export const useReviewStore = create((set, get) => ({
  reviews: {},
  currentReviews: [],
  averageRating: 0,
  ratingDistribution: {},
  loading: false,

  // Fetch reviews for product
  fetchProductReviews: async (productId) => {
    set({ loading: true });
    try {
      const reviews = await reviewService.getProductReviews(productId);
      const avgRating = await reviewService.getAverageRating(productId);
      const distribution = await reviewService.getRatingDistribution(productId);
      
      set(state => ({
        reviews: { ...state.reviews, [productId]: reviews },
        currentReviews: reviews,
        averageRating: avgRating,
        ratingDistribution: distribution,
        loading: false
      }));
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
      set({ loading: false });
    }
  },

  // Add new review
  addReview: async (productId, reviewData) => {
    try {
      const newReview = await reviewService.addReview(productId, reviewData);
      set(state => ({
        reviews: {
          ...state.reviews,
          [productId]: [newReview, ...(state.reviews[productId] || [])]
        },
        currentReviews: [newReview, ...state.currentReviews]
      }));
      
      // Refresh stats
      get().fetchProductReviews(productId);
      return newReview;
    } catch (error) {
      console.error('Failed to add review:', error);
      throw error;
    }
  },

  // Mark as helpful
  markHelpful: async (reviewId, productId) => {
    try {
      const updatedReview = await reviewService.markHelpful(reviewId);
      if (updatedReview) {
        set(state => ({
          reviews: {
            ...state.reviews,
            [productId]: state.reviews[productId].map(r =>
              r.id === reviewId ? updatedReview : r
            )
          }
        }));
      }
    } catch (error) {
      console.error('Failed to mark as helpful:', error);
    }
  },

  clearReviews: () => set({ reviews: {}, currentReviews: [], averageRating: 0 })
}));
