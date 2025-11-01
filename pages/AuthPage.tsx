import React, { useState, useContext } from 'react';
import { AppContext } from '../App';
import { UserRole } from '../types';

const CarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-brand-blue" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zM5 9a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H6z" clipRule="evenodd" transform="translate(-2 -2) scale(1.2)"/>
    <path d="M18.88 7.88c.44-.44.44-1.15 0-1.59l-1.59-1.59a1.12 1.12 0 00-1.59 0L14 6.41l-2-2-1.71-1.7a1.12 1.12 0 00-1.59 0L7.12 4.29a1.12 1.12 0 000 1.59L8.41 7.5l-2.09 2.09a1.12 1.12 0 000 1.59l1.59 1.59c.44.44 1.15.44 1.59 0l1.7-1.71 2-2 1.71 1.7c.44.44 1.15.44 1.59 0l1.58-1.58zM12 11.59l-2-2 1.71-1.7a.41.41 0 01.58 0l1.42 1.42a.41.41 0 010 .58L12 11.59z" />
  </svg>
);


const AuthPage: React.FC = () => {
  const { login } = useContext(AppContext);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.CUSTOMER);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      login(email, role);
    } else {
      alert('Please enter an email.');
    }
  };
  
  const RoleButton = ({ value, label }: { value: UserRole, label: string }) => (
    <button
      type="button"
      onClick={() => setRole(value)}
      className={`w-full px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${role === value ? 'bg-brand-blue text-white shadow-md' : 'bg-brand-gray-200 text-brand-gray-700 hover:bg-brand-gray-300'}`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-gray-200 to-brand-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 transform transition-all hover:scale-105 duration-300">
        <div className="flex flex-col items-center space-y-4">
          <CarIcon />
          <h1 className="text-3xl font-bold text-brand-blue text-center">City Car Service</h1>
          <p className="text-brand-gray-600 text-center">Your trusted partner in auto care. Made for India.</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="email" className="text-sm font-medium text-brand-gray-700">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g., rohan@example.com"
              className="mt-1 block w-full px-4 py-3 bg-brand-gray-100 border border-brand-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-yellow focus:border-transparent transition"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-brand-gray-700">I am a...</label>
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <RoleButton value={UserRole.CUSTOMER} label="Customer" />
              <RoleButton value={UserRole.SERVICE_PROVIDER} label="Service Provider" />
              <RoleButton value={UserRole.ADMIN} label="Admin" />
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-brand-yellow hover:bg-brand-yellow-dark text-brand-blue-dark font-bold py-3 px-4 rounded-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-yellow-300"
          >
            Login / Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthPage;