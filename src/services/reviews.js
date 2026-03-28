// Reviews & Ratings Service
const mockReviews = {
  1: [
    {
      id: 1,
      productId: 1,
      userId: 'user1',
      userName: 'John Doe',
      rating: 5,
      title: 'Excellent quality!',
      comment: 'Great sound quality and comfortable to wear. Highly recommended!',
      date: '2024-03-15',
      helpful: 24,
      verified: true
    },
    {
      id: 2,
      productId: 1,
      userId: 'user2',
      userName: 'Jane Smith',
      rating: 4,
      title: 'Good but pricey',
      comment: 'Works well but a bit expensive for the features offered.',
      date: '2024-03-10',
      helpful: 12,
      verified: true
    }
  ],
  2: [
    {
      id: 3,
      productId: 2,
      userId: 'user3',
      userName: 'Mike Johnson',
      rating: 5,
      title: 'Best cable ever',
      comment: 'Very durable and charges fast. Worth every penny!',
      date: '2024-03-18',
      helpful: 45,
      verified: true
    }
  ]
};

export const reviewService = {
  // Get reviews for product
  getProductReviews: async (productId) => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(mockReviews[productId] || []);
      }, 300);
    });
  },

  // Add new review
  addReview: async (productId, review) => {
    return new Promise(resolve => {
      setTimeout(() => {
        const newReview = {
          id: Date.now(),
          productId,
          ...review,
          date: new Date().toISOString().split('T')[0],
          helpful: 0,
          verified: true
        };

        if (!mockReviews[productId]) {
          mockReviews[productId] = [];
        }
        mockReviews[productId].unshift(newReview);
        resolve(newReview);
      }, 300);
    });
  },

  // Get average rating
  getAverageRating: async (productId) => {
    return new Promise(resolve => {
      setTimeout(() => {
        const reviews = mockReviews[productId] || [];
        if (reviews.length === 0) resolve(0);
        const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
        resolve(Math.round(avg * 10) / 10);
      }, 200);
    });
  },

  // Get rating distribution
  getRatingDistribution: async (productId) => {
    return new Promise(resolve => {
      setTimeout(() => {
        const reviews = mockReviews[productId] || [];
        const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
        reviews.forEach(r => {
          distribution[r.rating]++;
        });
        resolve(distribution);
      }, 200);
    });
  },

  // Mark review as helpful
  markHelpful: async (reviewId) => {
    return new Promise(resolve => {
      setTimeout(() => {
        for (const reviews of Object.values(mockReviews)) {
          const review = reviews.find(r => r.id === reviewId);
          if (review) {
            review.helpful++;
            resolve(review);
            return;
          }
        }
        resolve(null);
      }, 200);
    });
  }
};
