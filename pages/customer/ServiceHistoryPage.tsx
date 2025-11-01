import React, { useContext, useState } from 'react';
import { AppContext } from '../../App';
import { BOOKINGS, VEHICLES, SERVICES, GARAGES, REVIEWS } from '../../constants';
import { Booking, BookingStatus, Review } from '../../types';
import ReviewModal from '../../components/ReviewModal';
import ReceiptModal from '../../components/ReceiptModal';

const ServiceHistoryPage: React.FC = () => {
  const { currentUser } = useContext(AppContext);
  const userBookings = BOOKINGS.filter(b => b.userId === currentUser?.id).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  const [showReviewModal, setShowReviewModal] = useState<string | null>(null);
  const [showReceiptModal, setShowReceiptModal] = useState<Booking | null>(null);

  const getBookingDetails = (booking: Booking) => {
    const vehicle = VEHICLES.find(v => v.id === booking.vehicleId);
    const service = SERVICES.find(s => s.id === booking.serviceId);
    const garage = GARAGES.find(g => g.id === booking.garageId);
    return { vehicle, service, garage };
  };

  const handleReviewSubmit = (review: Omit<Review, 'id' | 'userId'>) => {
    if(currentUser) {
        const newReview: Review = {
            ...review,
            id: `r${REVIEWS.length + 1}`,
            userId: currentUser.id,
        };
        REVIEWS.push(newReview);
        alert('Thank you for your review!');
        setShowReviewModal(null);
    }
  };
  
  const StatusBadge = ({ status }: { status: BookingStatus }) => {
    const colorClasses = {
      [BookingStatus.SCHEDULED]: 'bg-blue-100 text-blue-800',
      [BookingStatus.IN_PROGRESS]: 'bg-yellow-100 text-yellow-800',
      [BookingStatus.COMPLETED]: 'bg-green-100 text-green-800',
      [BookingStatus.CANCELLED]: 'bg-red-100 text-red-800',
    };
    return <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${colorClasses[status]}`}>{status}</span>;
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-brand-blue mb-6">Service History</h2>
      
      {userBookings.length > 0 ? (
        <div className="space-y-4">
          {userBookings.map(booking => {
            const { vehicle, service, garage } = getBookingDetails(booking);
            const review = REVIEWS.find(r => r.bookingId === booking.id);

            return (
              <div key={booking.id} className="p-4 bg-brand-gray-50 rounded-lg shadow-sm">
                <div className="flex flex-col sm:flex-row justify-between">
                  <div>
                    <p className="font-bold text-lg text-brand-gray-800">{service?.name} for {vehicle?.make} {vehicle?.model}</p>
                    <p className="text-sm text-brand-gray-600">at <span className="font-semibold">{garage?.name}</span></p>
                    <p className="text-sm text-brand-gray-500">on {new Date(booking.date).toLocaleDateString()}</p>
                  </div>
                  <div className="mt-2 sm:mt-0 flex flex-col items-start sm:items-end">
                    <StatusBadge status={booking.status} />
                    <p className="font-bold text-lg mt-1">₹{service?.price.toFixed(2)}</p>
                  </div>
                </div>
                 <div className="border-t my-3"></div>
                 <div className="flex items-center justify-end space-x-3">
                    {booking.status === BookingStatus.COMPLETED && !review && (
                        <button onClick={() => setShowReviewModal(booking.id)} className="text-sm font-semibold text-brand-blue hover:underline">Leave a Review</button>
                    )}
                     {booking.status === BookingStatus.COMPLETED && review && (
                        <p className="text-sm text-brand-gray-500">⭐ {review.rating}/5</p>
                    )}
                     {booking.status === BookingStatus.COMPLETED && (
                        <button onClick={() => setShowReceiptModal(booking)} className="text-sm font-semibold bg-brand-gray-200 hover:bg-brand-gray-300 text-brand-gray-800 px-3 py-1 rounded-md">View Receipt</button>
                    )}
                 </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-center text-brand-gray-500">You have no service history yet.</p>
      )}

      {showReviewModal && (
        <ReviewModal 
          bookingId={showReviewModal}
          onClose={() => setShowReviewModal(null)}
          onSubmit={handleReviewSubmit}
        />
      )}
      {showReceiptModal && currentUser && (
        <ReceiptModal
          booking={showReceiptModal}
          user={currentUser}
          vehicle={VEHICLES.find(v => v.id === showReceiptModal.vehicleId)!}
          service={SERVICES.find(s => s.id === showReceiptModal.serviceId)!}
          garage={GARAGES.find(g => g.id === showReceiptModal.garageId)!}
          onClose={() => setShowReceiptModal(null)}
        />
      )}

    </div>
  );
};

export default ServiceHistoryPage;
