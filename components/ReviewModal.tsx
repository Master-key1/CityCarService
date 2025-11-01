import React, { useState } from 'react';
import { Review } from '../types';

interface ReviewModalProps {
  bookingId: string;
  onClose: () => void;
  onSubmit: (review: Omit<Review, 'id' | 'userId'>) => void;
}

interface StarProps {
  filled: boolean;
  onClick: () => void;
}

// FIX: Explicitly type Star as a React.FC to correctly handle the 'key' prop passed when mapping over an array.
const Star: React.FC<StarProps> = ({ filled, onClick }) => (
  <button type="button" onClick={onClick}>
    <svg className={`h-8 w-8 transition-colors ${filled ? 'text-yellow-400' : 'text-brand-gray-300 hover:text-yellow-300'}`} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  </button>
);

const ReviewModal: React.FC<ReviewModalProps> = ({ bookingId, onClose, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating > 0) {
      onSubmit({ bookingId, rating, comment });
    } else {
      alert("Please provide a rating.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg transform transition-all scale-100">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-brand-blue">Leave a Review</h2>
          <button onClick={onClose} className="text-brand-gray-400 hover:text-brand-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="font-semibold text-brand-gray-700 block mb-2">Your Rating</label>
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map(star => (
                <Star key={star} filled={star <= rating} onClick={() => setRating(star)} />
              ))}
            </div>
          </div>
          
          <div>
            <label htmlFor="comment" className="font-semibold text-brand-gray-700 block mb-2">Comments (optional)</label>
            <textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              placeholder="Tell us about your experience..."
              className="w-full p-3 bg-brand-gray-100 border border-brand-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-yellow"
            ></textarea>
          </div>
          
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 rounded-lg text-brand-gray-700 bg-brand-gray-200 hover:bg-brand-gray-300 font-semibold transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-lg bg-brand-yellow hover:bg-brand-yellow-dark text-brand-blue-dark font-bold transition-transform transform hover:scale-105"
            >
              Submit Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReviewModal;