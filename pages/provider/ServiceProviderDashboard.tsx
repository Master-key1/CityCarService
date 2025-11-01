import React, { useState, useContext } from 'react';
import { AppContext } from '../../App';
import { ServiceProviderView, BookingStatus } from '../../types';
import { GARAGES, BOOKINGS, USERS, VEHICLES, SERVICES } from '../../constants';
import ServiceProviderProfilePage from './ServiceProviderProfilePage';

const ServiceProviderDashboard: React.FC = () => {
  const { currentUser, logout } = useContext(AppContext);
  const [activeView, setActiveView] = useState<ServiceProviderView>('dashboard');

  const garage = GARAGES.find(g => g.id === currentUser?.garageId);
  const garageBookings = garage ? BOOKINGS.filter(b => b.garageId === garage.id) : [];

  const DashboardHome = () => (
    <div>
        <h2 className="text-3xl font-bold text-brand-blue mb-6">Welcome, {garage?.name}!</h2>
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold text-brand-gray-800 mb-4">Upcoming & Current Bookings</h3>
            {garageBookings.filter(b => b.status === BookingStatus.SCHEDULED || b.status === BookingStatus.IN_PROGRESS).length > 0 ? (
                <div className="space-y-3">
                    {garageBookings
                        .filter(b => b.status === BookingStatus.SCHEDULED || b.status === BookingStatus.IN_PROGRESS)
                        .map(booking => {
                            const user = USERS.find(u => u.id === booking.userId);
                            const vehicle = VEHICLES.find(v => v.id === booking.vehicleId);
                            const service = SERVICES.find(s => s.id === booking.serviceId);
                            return (
                                <div key={booking.id} className="p-3 border rounded-lg">
                                    <p className="font-bold">{service?.name} for {vehicle?.make} {vehicle?.model}</p>
                                    <p className="text-sm">Customer: {user?.name}</p>
                                    <p className="text-sm">Date: {new Date(booking.date).toLocaleString()}</p>
                                    <p className="text-sm">Status: <span className="font-semibold">{booking.status}</span></p>
                                </div>
                            );
                        })}
                </div>
            ) : (
                <p>No upcoming bookings.</p>
            )}
        </div>
    </div>
  );

  const renderView = () => {
    switch (activeView) {
      case 'profile':
        return garage ? <ServiceProviderProfilePage garage={garage} /> : <p>Garage not found.</p>;
      case 'dashboard':
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-gray-200">
      <header className="bg-brand-blue-dark p-4 shadow-lg flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">Service Provider Portal</h1>
        <div>
          <span className="text-brand-gray-300 mr-4 hidden md:inline">Welcome, {currentUser?.name}</span>
          <button
            onClick={() => setActiveView('profile')}
            className="text-white font-semibold mr-4 hover:underline"
          >
            My Profile
          </button>
          <button
            onClick={logout}
            className="bg-brand-yellow hover:bg-brand-yellow-dark text-brand-blue-dark font-semibold py-2 px-4 rounded-lg text-sm"
          >
            Logout
          </button>
        </div>
      </header>
       <main className="p-8">
         {activeView !== 'dashboard' && (
          <button onClick={() => setActiveView('dashboard')} className="mb-6 text-brand-blue font-semibold hover:underline">
            &larr; Back to Dashboard
          </button>
        )}
        {renderView()}
      </main>
    </div>
  );
};

export default ServiceProviderDashboard;
