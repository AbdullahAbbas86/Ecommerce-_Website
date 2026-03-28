import React, { useState, useEffect } from 'react';
import { FiThumbsUp, FiStar } from 'react-icons/fi';
import { useReviewStore } from '../../store/reviewStore';
import { useAuthStore } from '../../store/authStore';

const ReviewsAndRatings = ({ productId, productName }) => {
  const { currentReviews, averageRating, ratingDistribution, loading, fetchProductReviews, addReview } = useReviewStore();
  const { isAuthenticated, user } = useAuthStore();
  
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [hoveredRating, setHoveredRating] = useState(0);

  useEffect(() => {
    fetchProductReviews(productId);
  }, [productId, fetchProductReviews]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login to submit a review');
      return;
    }

    setSubmitting(true);
    try {
      await addReview(productId, {
        userId: user.id,
        userName: user.name,
        rating,
        title,
        comment
      });
      
      setRating(5);
      setTitle('');
      setComment('');
      setShowForm(false);
      alert('Review submitted successfully!');
    } catch (error) {
      alert('Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  const getRatingPercentage = (count) => {
    const total = Object.values(ratingDistribution || {}).reduce((a, b) => a + b, 0);
    return total === 0 ? 0 : Math.round((count / total) * 100);
  };

  return (
    <div className='bg-white rounded-lg p-6 shadow-md'>
      {/* Rating Summary */}
      <div className='mb-8'>
        <h2 className='text-2xl font-bold mb-6'>Reviews & Ratings</h2>
        
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {/* Overall Rating */}
          <div className='text-center'>
            <div className='text-4xl font-bold text-blue-600 mb-2'>{averageRating}</div>
            <div className='flex justify-center mb-2'>
              {[...Array(5)].map((_, i) => (
                <FiStar
                  key={i}
                  className={`text-lg ${
                    i < Math.round(averageRating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <p className='text-gray-600'>Based on {currentReviews.length} reviews</p>
          </div>

          {/* Rating Distribution */}
          <div className='md:col-span-2'>
            {[5, 4, 3, 2, 1].map(stars => (
              <div key={stars} className='flex items-center mb-3'>
                <span className='w-12'>{stars} ⭐</span>
                <div className='flex-1 mx-4 bg-gray-200 rounded-full h-2'>
                  <div
                    className='bg-yellow-400 h-2 rounded-full'
                    style={{ width: `${getRatingPercentage(ratingDistribution[stars] || 0)}%` }}
                  />
                </div>
                <span className='w-12 text-right text-sm text-gray-600'>
                  {getRatingPercentage(ratingDistribution[stars] || 0)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Write Review Button */}
      {isAuthenticated && !showForm && (
        <button
          onClick={() => setShowForm(true)}
          className='mb-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700'
        >
          Write a Review
        </button>
      )}

      {/* Review Form */}
      {showForm && (
        <form onSubmit={handleSubmitReview} className='mb-8 bg-gray-50 p-6 rounded-lg'>
          <h3 className='text-lg font-bold mb-4'>Share Your Experience</h3>
          
          <div className='mb-4'>
            <label className='block font-semibold mb-2'>Rating *</label>
            <div className='flex gap-2'>
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  type='button'
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className='text-3xl'
                >
                  {star <= (hoveredRating || rating) ? '⭐' : '☆'}
                </button>
              ))}
            </div>
          </div>

          <div className='mb-4'>
            <label className='block font-semibold mb-2'>Review Title *</label>
            <input
              type='text'
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder='Summarize your review'
              className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600'
              required
            />
          </div>

          <div className='mb-4'>
            <label className='block font-semibold mb-2'>Review Comment *</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder='Share your experience with this product'
              rows='4'
              className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600'
              required
            />
          </div>

          <div className='flex gap-2'>
            <button
              type='submit'
              disabled={submitting}
              className='bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400'
            >
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
            <button
              type='button'
              onClick={() => setShowForm(false)}
              className='bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400'
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Reviews List */}
      <div>
        <h3 className='text-lg font-bold mb-4'>
          {currentReviews.length} Customer Reviews
        </h3>
        
        {loading ? (
          <p className='text-gray-500'>Loading reviews...</p>
        ) : currentReviews.length === 0 ? (
          <p className='text-gray-500'>No reviews yet. Be the first to review!</p>
        ) : (
          <div className='space-y-4'>
            {currentReviews.map(review => (
              <div key={review.id} className='border-b pb-4'>
                <div className='flex justify-between items-start mb-2'>
                  <div>
                    <div className='flex items-center gap-2'>
                      <span className='font-semibold'>{review.userName}</span>
                      {review.verified && (
                        <span className='text-xs bg-green-100 text-green-800 px-2 py-1 rounded'>
                          Verified Purchase
                        </span>
                      )}
                    </div>
                    <div className='flex items-center gap-4 text-sm text-gray-600'>
                      <span>{[...Array(5)].map((_, i) => i < review.rating ? '⭐' : '☆').join('')}</span>
                      <span>{review.date}</span>
                    </div>
                  </div>
                </div>

                <h4 className='font-semibold mb-2'>{review.title}</h4>
                <p className='text-gray-700 mb-3'>{review.comment}</p>

                <button className='text-sm text-blue-600 hover:underline flex items-center gap-2'>
                  <FiThumbsUp className='text-lg' />
                  Helpful ({review.helpful})
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewsAndRatings;
