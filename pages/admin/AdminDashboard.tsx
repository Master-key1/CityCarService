import React, { useState, useContext } from 'react';
import { AppContext } from '../../App';
import { AdminView } from '../../types';
import { BOOKINGS, USERS, GARAGES, SERVICES } from '../../constants';

const DashboardCard = ({ title, value, icon }: { title: string; value: string | number; icon: React.ReactNode }) => (
  <div className="bg-white p-6 rounded-xl shadow-md flex items-center space-x-4">
    <div className="bg-brand-blue-light p-3 rounded-full">{icon}</div>
    <div>
      <p className="text-sm font-medium text-brand-gray-500">{title}</p>
      <p className="text-2xl font-bold text-brand-gray-800">{value}</p>
    </div>
  </div>
);

const AdminDashboard: React.FC = () => {
  const { currentUser, logout } = useContext(AppContext);
  const [activeView, setActiveView] = useState<AdminView>('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <div>
            <h2 className="text-3xl font-bold text-brand-blue mb-6">Admin Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <DashboardCard title="Total Bookings" value={BOOKINGS.length} icon={<svg className="h-6 w-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>} />
              <DashboardCard title="Total Users" value={USERS.length} icon={<svg className="h-6 w-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197" /></svg>} />
              <DashboardCard title="Registered Garages" value={GARAGES.length} icon={<svg className="h-6 w-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>} />
              <DashboardCard title="Total Services" value={SERVICES.length} icon={<svg className="h-6 w-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.096 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>} />
            </div>
            {/* Here you could add tables for recent bookings, etc. */}
          </div>
        );
      // Other cases for 'bookings', 'users', 'garages' could be implemented here
      default:
        return <div>Select a view</div>;
    }
  };

  return (
    <div className="min-h-screen bg-brand-gray-200">
      <header className="bg-brand-blue-dark p-4 shadow-lg flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
        <div>
          <span className="text-brand-gray-300 mr-4 hidden md:inline">Welcome, {currentUser?.name}</span>
          <button
            onClick={logout}
            className="bg-brand-yellow hover:bg-brand-yellow-dark text-brand-blue-dark font-semibold py-2 px-4 rounded-lg text-sm"
          >
            Logout
          </button>
        </div>
      </header>
      <main className="p-8">
        {renderView()}
      </main>
    </div>
  );
};

export default AdminDashboard;
