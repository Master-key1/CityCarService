import React, { useState } from 'react';
import { Garage, Service } from '../../types';
import { SERVICES } from '../../constants';

interface ServiceProviderProfilePageProps {
  garage: Garage;
}

const ServiceProviderProfilePage: React.FC<ServiceProviderProfilePageProps> = ({ garage }) => {
  const [garageDetails, setGarageDetails] = useState(garage);
  const [isEditing, setIsEditing] = useState(false);

  const garageServices = SERVICES.filter(s => garage.services.includes(s.id));

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    // Nested state update for location
    if (name === 'address') {
      setGarageDetails(prev => ({
        ...prev,
        location: { ...prev.location, address: value },
      }));
    } else {
      setGarageDetails(prev => ({ ...prev, [name]: value }));
    }
  };
  
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Saving new details:", garageDetails);
    // In a real app, this would be an API call
    alert("Profile updated successfully!");
    setIsEditing(false);
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h2 className="text-3xl font-bold text-brand-blue">My Garage Profile</h2>
        {!isEditing && (
            <button 
                onClick={() => setIsEditing(true)}
                className="mt-2 sm:mt-0 bg-brand-blue hover:bg-brand-blue-dark text-white font-semibold py-2 px-4 rounded-lg text-sm transition-colors"
            >
                Edit Profile
            </button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="space-y-4">
            <div>
                <label className="font-semibold text-brand-gray-700 block mb-1">Garage Name</label>
                <input type="text" name="name" value={garageDetails.name} onChange={handleInputChange} className="w-full p-3 bg-brand-gray-100 border border-brand-gray-300 rounded-lg" />
            </div>
             <div>
                <label className="font-semibold text-brand-gray-700 block mb-1">Address</label>
                <input type="text" name="address" value={garageDetails.location.address} onChange={handleInputChange} className="w-full p-3 bg-brand-gray-100 border border-brand-gray-300 rounded-lg" />
            </div>
             <div>
                <label className="font-semibold text-brand-gray-700 block mb-1">GSTIN</label>
                <input type="text" name="gstin" value={garageDetails.gstin || ''} onChange={handleInputChange} className="w-full p-3 bg-brand-gray-100 border border-brand-gray-300 rounded-lg" />
            </div>
            <div className="flex justify-end space-x-4 pt-4">
                 <button type="button" onClick={() => setIsEditing(false)} className="px-6 py-2 rounded-lg text-brand-gray-700 bg-brand-gray-200 hover:bg-brand-gray-300 font-semibold">Cancel</button>
                 <button type="submit" className="px-6 py-2 rounded-lg bg-brand-yellow hover:bg-brand-yellow-dark text-brand-blue-dark font-bold">Save Changes</button>
            </div>
        </form>
      ) : (
        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold text-brand-gray-500 uppercase">Garage Name</p>
            <p className="text-lg text-brand-gray-800">{garageDetails.name}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-brand-gray-500 uppercase">Address</p>
            <p className="text-lg text-brand-gray-800">{garageDetails.location.address}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-brand-gray-500 uppercase">GSTIN</p>
            <p className="text-lg text-brand-gray-800 font-mono">{garageDetails.gstin || 'Not Provided'}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-brand-gray-500 uppercase">Services Offered</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {garageServices.map(service => (
                <span key={service.id} className="bg-brand-blue-dark text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {service.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceProviderProfilePage;
