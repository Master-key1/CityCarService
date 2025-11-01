import React, { useState } from 'react';
import { Booking, Service } from '../types';

interface PaymentModalProps {
  booking: Booking;
  service: Service;
  onClose: () => void;
  onPaymentSuccess: () => void;
}

const GST_RATE = 0.18;

const PaymentModal: React.FC<PaymentModalProps> = ({ booking, service, onClose, onPaymentSuccess }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = service.price;
  const gstAmount = subtotal * GST_RATE;
  const total = subtotal + gstAmount;
  
  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate API call for payment processing
    setTimeout(() => {
      setIsProcessing(false);
      alert('Payment successful!');
      onPaymentSuccess();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md transform transition-all scale-100">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-brand-blue">Complete Payment</h2>
          <button onClick={onClose} className="text-brand-gray-400 hover:text-brand-gray-600">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-brand-gray-100 rounded-lg">
            <h3 className="font-semibold text-brand-gray-800">Service: {service.name}</h3>
            <p className="text-sm text-brand-gray-600">Booking ID: {booking.id.toUpperCase()}</p>
          </div>
          
          <div className="space-y-2 border-t pt-4">
              <div className="flex justify-between">
                <span className="text-brand-gray-600">Subtotal:</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-gray-600">GST ({GST_RATE * 100}%):</span>
                <span>₹{gstAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-xl mt-2">
                <span className="text-brand-blue">Total Amount:</span>
                <span className="text-brand-blue">₹{total.toFixed(2)}</span>
              </div>
          </div>
          
          <div className="pt-4">
             <button
              onClick={handlePayment}
              disabled={isProcessing}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition-all disabled:bg-gray-400"
            >
              {isProcessing ? 'Processing...' : `Pay ₹${total.toFixed(2)}`}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 w-full text-center py-2 text-brand-gray-600 hover:text-brand-gray-800 font-semibold"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
