import React, { useState, useEffect } from 'react';
import { GARAGES } from '../../constants';
import { Garage, CustomerView } from '../../types';

interface MapPageProps {
  setActiveView: (view: CustomerView) => void;
}

const MapPlaceholder = ({ onGarageSelect }: { onGarageSelect: (garage: Garage) => void }) => {
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        console.error("Error getting user location:", error);
        // Fallback location (e.g., center of LA)
        setUserLocation({ lat: 34.0522, lng: -118.2437 });
      }
    );
  }, []);

  return (
    <div className="relative w-full h-96 bg-brand-gray-200 rounded-lg overflow-hidden shadow-inner border-4 border-white">
      <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{backgroundImage: "url('https://i.imgur.com/7i2catF.png')"}}></div>
      {userLocation && (
        <div
          className="absolute w-4 h-4 bg-blue-500 rounded-full border-2 border-white transform -translate-x-1/2 -translate-y-1/2 animate-pulse"
          style={{ top: '50%', left: '50%' }}
          title="Your Location"
        ></div>
      )}
      {GARAGES.map((garage, index) => {
        // Simple positioning logic for demo purposes
        const top = 20 + (index * 25) % 60;
        const left = 15 + (index * 35) % 70;
        return (
          <button
            key={garage.id}
            onClick={() => onGarageSelect(garage)}
            className="absolute transform -translate-x-1/2 -translate-y-full p-1"
            style={{ top: `${top}%`, left: `${left}%` }}
          >
            <div className="relative">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-600 drop-shadow-lg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-bold text-xs">{index + 1}</span>
            </div>
            <span className="text-xs font-semibold bg-white px-2 py-1 rounded-md shadow-md whitespace-nowrap">{garage.name}</span>
          </button>
        );
      })}
    </div>
  );
};


const MapPage: React.FC<MapPageProps> = ({ setActiveView }) => {
  const [selectedGarage, setSelectedGarage] = useState<Garage | null>(null);

  return (
    <div>
      <h2 className="text-3xl font-bold text-brand-blue mb-2">Find a Garage</h2>
      <p className="text-brand-gray-500 mb-6">Locate our partner garages near you and book a service.</p>
      
      <MapPlaceholder onGarageSelect={setSelectedGarage} />

      {selectedGarage && (
        <div className="mt-6 bg-white p-6 rounded-lg shadow-lg animate-fade-in-up">
          <h3 className="text-2xl font-bold text-brand-blue">{selectedGarage.name}</h3>
          <p className="text-brand-gray-600 mb-4">{selectedGarage.location.address}</p>
          <button
            onClick={() => setActiveView('book')}
            className="bg-brand-yellow hover:bg-brand-yellow-dark text-brand-blue-dark font-bold py-2 px-6 rounded-lg transition-transform transform hover:scale-105"
          >
            Book Service Here
          </button>
        </div>
      )}
    </div>
  );
};

export default MapPage;
