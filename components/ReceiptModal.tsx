import React from 'react';
import { Booking, User, Vehicle, Service, Garage } from '../types';

interface ReceiptModalProps {
  booking: Booking;
  user: User;
  vehicle: Vehicle;
  service: Service;
  garage: Garage;
  onClose: () => void;
}

const GST_RATE = 0.18; // 18%

const ReceiptModal: React.FC<ReceiptModalProps> = ({ booking, user, vehicle, service, garage, onClose }) => {

  const subtotal = service.price;
  const gstAmount = subtotal * GST_RATE;
  const total = subtotal + gstAmount;

  const handlePrint = () => {
    window.print();
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 print:bg-white print:items-start">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl transform transition-all scale-100">
        <div className="p-8" id="receipt-content">
          <style>{`
            @media print {
              body * {
                visibility: hidden;
              }
              #receipt-content, #receipt-content * {
                visibility: visible;
              }
              #receipt-content {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
              }
              .no-print {
                display: none;
              }
            }
          `}</style>
          {/* Header */}
          <div className="flex justify-between items-start pb-4 border-b">
            <div>
              <h1 className="text-2xl font-bold text-brand-blue">Tax Invoice</h1>
              <p className="text-brand-gray-600">Invoice #: {booking.id.toUpperCase()}</p>
              <p className="text-brand-gray-600">Date: {new Date(booking.date).toLocaleDateString()}</p>
            </div>
            <div className="text-right">
              <h2 className="text-xl font-bold text-brand-gray-800">{garage.name}</h2>
              <p className="text-sm text-brand-gray-600">{garage.location.address}</p>
              {garage.gstin && <p className="text-sm text-brand-gray-600">GSTIN: {garage.gstin}</p>}
            </div>
          </div>
          
          {/* Bill To */}
          <div className="grid grid-cols-2 gap-4 py-4 border-b">
            <div>
              <h3 className="font-semibold text-brand-gray-700 mb-1">BILL TO:</h3>
              <p className="font-bold">{user.name}</p>
              <p className="text-sm">{user.email}</p>
            </div>
             <div>
              <h3 className="font-semibold text-brand-gray-700 mb-1">VEHICLE SERVICED:</h3>
              <p className="font-bold">{vehicle.make} {vehicle.model} ({vehicle.year})</p>
              <p className="text-sm font-mono bg-brand-gray-200 px-2 py-0.5 rounded inline-block">{vehicle.licensePlate}</p>
            </div>
          </div>

          {/* Items Table */}
          <div className="py-4">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left font-semibold text-brand-gray-700 py-2">DESCRIPTION</th>
                  <th className="text-right font-semibold text-brand-gray-700 py-2">AMOUNT</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-2">{service.name}</td>
                  <td className="text-right py-2">₹{subtotal.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          {/* Totals */}
          <div className="flex justify-end pt-4">
            <div className="w-full max-w-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-brand-gray-600">Subtotal:</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-gray-600">GST ({GST_RATE * 100}%):</span>
                <span>₹{gstAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-xl border-t pt-2 mt-2">
                <span className="text-brand-blue">Total:</span>
                <span className="text-brand-blue">₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-brand-gray-100 p-4 flex justify-end space-x-4 rounded-b-lg no-print">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 rounded-lg text-brand-gray-700 bg-brand-gray-200 hover:bg-brand-gray-300 font-semibold transition"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="px-6 py-2 rounded-lg bg-brand-blue hover:bg-brand-blue-dark text-white font-bold transition-transform transform hover:scale-105"
            >
              Print Receipt
            </button>
          </div>
      </div>
    </div>
  );
};

export default ReceiptModal;