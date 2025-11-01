import React, { useState, useContext } from 'react';
import { AppContext } from '../../App';
import { VEHICLES, SERVICES, GARAGES, BOOKINGS } from '../../constants';
import { BookingStatus, Vehicle, Service, Garage, CustomerView } from '../../types';

interface BookServicePageProps {
  setActiveView: (view: CustomerView) => void;
}

const BookServicePage: React.FC<BookServicePageProps> = ({ setActiveView }) => {
  const { currentUser } = useContext(AppContext);
  const userVehicles = VEHICLES.filter(v => v.userId === currentUser?.id);

  const [selectedVehicle, setSelectedVehicle] = useState<string>(userVehicles[0]?.id || '');
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0]?.id || '');
  const [selectedGarage, setSelectedGarage] = useState<string>(GARAGES[0]?.id || '');
  const [bookingDate, setBookingDate] = useState<string>('');
  const [bookingTime, setBookingTime] = useState<string>('');

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVehicle || !selectedService || !selectedGarage || !bookingDate || !bookingTime) {
      alert('Please fill out all fields.');
      return;
    }
    
    if (currentUser) {
        const newBooking = {
            id: `b${BOOKINGS.length + 1}`,
            userId: currentUser.id,
            vehicleId: selectedVehicle,
            serviceId: selectedService,
            garageId: selectedGarage,
            date: new Date(`${bookingDate}T${bookingTime}:00`).toISOString(),
            status: BookingStatus.SCHEDULED,
        };
        
        BOOKINGS.push(newBooking);
        alert('Service booked successfully!');
        setActiveView('dashboard');
    }
  };
  
  const availableGarages = GARAGES.filter(g => g.services.includes(selectedService));

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-brand-blue mb-6">Book a New Service</h2>
      <form onSubmit={handleBooking} className="space-y-6">
        <div>
          <label htmlFor="vehicle" className="font-semibold text-brand-gray-700 block mb-2">Select Your Vehicle</label>
          <select id="vehicle" value={selectedVehicle} onChange={e => setSelectedVehicle(e.target.value)} className="w-full p-3 bg-brand-gray-100 border border-brand-gray-300 rounded-lg">
            {userVehicles.map((v: Vehicle) => <option key={v.id} value={v.id}>{v.make} {v.model} ({v.licensePlate})</option>)}
          </select>
        </div>
        
        <div>
          <label htmlFor="service" className="font-semibold text-brand-gray-700 block mb-2">Select Service</label>
          <select id="service" value={selectedService} onChange={e => setSelectedService(e.target.value)} className="w-full p-3 bg-brand-gray-100 border border-brand-gray-300 rounded-lg">
            {SERVICES.map((s: Service) => <option key={s.id} value={s.id}>{s.name} - ₹{s.price}</option>)}
          </select>
        </div>

        <div>
          <label htmlFor="garage" className="font-semibold text-brand-gray-700 block mb-2">Select Garage</label>
          <select id="garage" value={selectedGarage} onChange={e => setSelectedGarage(e.target.value)} className="w-full p-3 bg-brand-gray-100 border border-brand-gray-300 rounded-lg">
            {availableGarages.length > 0 ? (
                availableGarages.map((g: Garage) => <option key={g.id} value={g.id}>{g.name} - {g.location.address}</option>)
            ) : (
                <option disabled>No garages offer this service</option>
            )}
          </select>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
                 <label htmlFor="date" className="font-semibold text-brand-gray-700 block mb-2">Preferred Date</label>
                <input type="date" id="date" value={bookingDate} onChange={e => setBookingDate(e.target.value)} className="w-full p-3 bg-brand-gray-100 border border-brand-gray-300 rounded-lg" />
            </div>
             <div>
                 <label htmlFor="time" className="font-semibold text-brand-gray-700 block mb-2">Preferred Time</label>
                <input type="time" id="time" value={bookingTime} onChange={e => setBookingTime(e.target.value)} className="w-full p-3 bg-brand-gray-100 border border-brand-gray-300 rounded-lg" />
            </div>
        </div>

        <button type="submit" className="w-full bg-brand-yellow hover:bg-brand-yellow-dark text-brand-blue-dark font-bold py-3 px-4 rounded-lg transition-transform transform hover:scale-105">
          Confirm Booking
        </button>
      </form>
    </div>
  );
};

export default BookServicePage;
