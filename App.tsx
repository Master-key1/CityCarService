import React, { useState, useMemo, useCallback } from 'react';
import AuthPage from './pages/AuthPage';
import CustomerDashboard from './pages/customer/CustomerDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import ServiceProviderDashboard from './pages/provider/ServiceProviderDashboard';
import { User, UserRole } from './types';
import { USERS } from './constants';

export const AppContext = React.createContext<{
  currentUser: User | null;
  login: (email: string, role: UserRole) => void;
  logout: () => void;
}>({
  currentUser: null,
  login: () => {},
  logout: () => {},
});

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const login = useCallback((email: string, role: UserRole) => {
    const user = USERS.find(u => u.email === email && u.role === role);
    if (user) {
      setCurrentUser(user);
    } else {
      alert('User not found. Using mock user.');
      setCurrentUser(USERS.find(u => u.role === role) || null);
    }
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const contextValue = useMemo(() => ({ currentUser, login, logout }), [currentUser, login, logout]);
  
  const renderContent = () => {
    if (!currentUser) {
      return <AuthPage />;
    }
    switch (currentUser.role) {
      case UserRole.CUSTOMER:
        return <CustomerDashboard />;
      case UserRole.ADMIN:
        return <AdminDashboard />;
      case UserRole.SERVICE_PROVIDER:
        return <ServiceProviderDashboard />;
      default:
        return <AuthPage />;
    }
  };

  return (
    <AppContext.Provider value={contextValue}>
      <div className="min-h-screen bg-brand-gray-100 font-sans text-brand-gray-800">
        {renderContent()}
      </div>
    </AppContext.Provider>
  );
};

export default App;