import React, { useContext, useState } from 'react';
import { AppContext } from '../../App';
import { VEHICLES } from '../../constants';
import { Vehicle } from '../../types';

const MyVehiclesPage: React.FC = () => {
  const { currentUser } = useContext(AppContext);
  const [userVehicles, setUserVehicles] = useState<Vehicle[]>(
    VEHICLES.filter(v => v.userId === currentUser?.id)
  );
  const [isAdding, setIsAdding] = useState(false);
  const [newVehicle, setNewVehicle] = useState({
    make: '',
    model: '',
    year: '',
    licensePlate: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewVehicle(prev => ({ ...prev, [name]: value }));
  };

  const handleAddVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentUser && newVehicle.make && newVehicle.model && newVehicle.year && newVehicle.licensePlate) {
      const vehicleToAdd: Vehicle = {
        id: `v${VEHICLES.length + 1}`,
        userId: currentUser.id,
        make: newVehicle.make,
        model: newVehicle.model,
        year: parseInt(newVehicle.year, 10),
        licensePlate: newVehicle.licensePlate,
      };
      // In a real app, this would be an API call. For now, update constants and local state.
      VEHICLES.push(vehicleToAdd);
      setUserVehicles(prev => [...prev, vehicleToAdd]);
      setNewVehicle({ make: '', model: '', year: '', licensePlate: '' });
      setIsAdding(false);
      alert('Vehicle added successfully!');
    } else {
      alert('Please fill out all fields.');
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-brand-blue">My Vehicles</h2>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="bg-brand-yellow hover:bg-brand-yellow-dark text-brand-blue-dark font-bold py-2 px-4 rounded-lg transition-transform transform hover:scale-105"
        >
          {isAdding ? 'Cancel' : '+ Add Vehicle'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleAddVehicle} className="mb-8 p-6 bg-brand-gray-100 rounded-lg space-y-4 animate-fade-in-down">
          <h3 className="text-xl font-semibold text-brand-gray-800">Add a New Vehicle</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input name="make" value={newVehicle.make} onChange={handleInputChange} placeholder="Make (e.g., Maruti Suzuki)" className="w-full p-3 border border-brand-gray-300 rounded-lg" required />
            <input name="model" value={newVehicle.model} onChange={handleInputChange} placeholder="Model (e.g., Swift)" className="w-full p-3 border border-brand-gray-300 rounded-lg" required />
            <input name="year" type="number" value={newVehicle.year} onChange={handleInputChange} placeholder="Year (e.g., 2021)" className="w-full p-3 border border-brand-gray-300 rounded-lg" required />
            <input name="licensePlate" value={newVehicle.licensePlate} onChange={handleInputChange} placeholder="License Plate (e.g., MH12AB1234)" className="w-full p-3 border border-brand-gray-300 rounded-lg" required />
          </div>
          <button type="submit" className="w-full sm:w-auto bg-brand-blue hover:bg-brand-blue-dark text-white font-bold py-2 px-6 rounded-lg">Save Vehicle</button>
        </form>
      )}

      {userVehicles.length > 0 ? (
        <div className="space-y-4">
          {userVehicles.map(vehicle => (
            <div key={vehicle.id} className="p-4 bg-brand-gray-50 rounded-lg flex items-center justify-between shadow-sm">
              <div>
                <p className="font-bold text-lg text-brand-gray-800">{vehicle.make} {vehicle.model}</p>
                <p className="text-sm text-brand-gray-600">Year: {vehicle.year}</p>
              </div>
              <span className="text-sm font-mono bg-brand-gray-200 px-3 py-1 rounded-full">{vehicle.licensePlate}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-brand-gray-500">You have not added any vehicles yet.</p>
      )}
    </div>
  );
};

export default MyVehiclesPage;
