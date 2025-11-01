import React, { useState, useContext } from 'react';
import { AppContext } from '../../App';
import ServiceHistoryPage from './ServiceHistoryPage';
import BookServicePage from './BookServicePage';
import MapPage from './MapPage';
import MyVehiclesPage from './MyVehiclesPage';
import { CustomerView } from '../../types';

const CarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const HistoryIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const MapIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const VehiclesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>;

const CustomerDashboard: React.FC = () => {
  const { currentUser, logout } = useContext(AppContext);
  const [activeView, setActiveView] = useState<CustomerView>('dashboard');

  const NavButton = ({ view, label, icon }: { view: CustomerView; label: string; icon: React.ReactNode }) => (
    <button
      onClick={() => setActiveView(view)}
      className="flex flex-col items-center justify-center p-4 sm:p-6 bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-brand-blue hover:text-brand-blue-dark text-center"
    >
      {icon}
      <span className="font-semibold text-sm sm:text-base">{label}</span>
    </button>
  );

  const DashboardHome = () => (
    <div className="text-center">
      <h2 className="text-3xl sm:text-4xl font-bold text-brand-blue mb-2">Welcome, {currentUser?.name}!</h2>
      <p className="text-brand-gray-600 mb-8 sm:mb-10">What would you like to do today?</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <NavButton view="book" label="Book a Service" icon={<CarIcon />} />
        <NavButton view="history" label="Service History" icon={<HistoryIcon />} />
        <NavButton view="map" label="Find Garages" icon={<MapIcon />} />
        <NavButton view="vehicles" label="My Vehicles" icon={<VehiclesIcon />} />
      </div>
    </div>
  );

  const renderView = () => {
    switch (activeView) {
      case 'book':
        return <BookServicePage setActiveView={setActiveView} />;
      case 'history':
        return <ServiceHistoryPage />;
      case 'map':
        return <MapPage setActiveView={setActiveView} />;
      case 'vehicles':
        return <MyVehiclesPage />;
      case 'dashboard':
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-gray-200">
      <header className="bg-brand-blue-dark p-4 shadow-lg flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
        <h1 className="text-xl sm:text-2xl font-bold text-white">City Car Service</h1>
        <div className="flex items-center">
          <span className="text-brand-gray-300 mr-4 text-sm sm:text-base hidden md:inline">Welcome, {currentUser?.name}</span>
          <button
            onClick={logout}
            className="bg-brand-yellow hover:bg-brand-yellow-dark text-brand-blue-dark font-semibold py-2 px-4 rounded-lg text-sm transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="p-4 sm:p-8">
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

export default CustomerDashboard;
