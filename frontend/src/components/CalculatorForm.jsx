import React, { useState, useEffect } from 'react';

function CalculatorForm({ onCalculate, isLoading }) {
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [householdType, setHouseholdType] = useState('Single');

  // --- Data Fetching ---
  // In a real app, this would fetch from the backend.
  // Using placeholders for now.
  useEffect(() => {
    // Fetch states on component mount
    // fetch('/api/states').then(res => res.json()).then(setStates);
    setStates([
      { id: 1, name: 'Maharashtra' },
      { id: 2, name: 'Delhi' },
      { id: 3, name: 'Karnataka' },
    ]);
  }, []);

  useEffect(() => {
    if (selectedState) {
      // Fetch cities when a state is selected
      // fetch(`/api/cities?state=${selectedState}`).then(res => res.json()).then(setCities);
      // Placeholder logic:
      const dummyCities = {
        Maharashtra: [{ id: 101, name: 'Mumbai' }, { id: 102, name: 'Pune' }],
        Delhi: [{ id: 201, name: 'New Delhi' }],
        Karnataka: [{ id: 301, name: 'Bengaluru' }],
      };
      setCities(dummyCities[selectedState] || []);
      setSelectedCity(''); // Reset city selection
    } else {
      setCities([]);
    }
  }, [selectedState]);

  // --- Event Handlers ---
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedCity || !householdType) {
      alert('Please select a city and household type.');
      return;
    }
    onCalculate({ cityId: selectedCity, householdType });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">Your Details</h2>

      {/* State Selection */}
      <div className="mb-4">
        <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">State / UT</label>
        <select
          id="state"
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md"
        >
          <option value="">Select a State</option>
          {states.map(state => (
            <option key={state.id} value={state.name}>{state.name}</option>
          ))}
        </select>
      </div>

      {/* City Selection */}
      <div className="mb-4">
        <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">City</label>
        <select
          id="city"
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md"
          disabled={!selectedState || cities.length === 0}
        >
          <option value="">Select a City</option>
          {cities.map(city => (
            <option key={city.id} value={city.id}>{city.name}</option>
          ))}
        </select>
      </div>

      {/* Household Type Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Household Type</label>
        <div className="flex flex-wrap gap-2">
          {['Student', 'Single', 'Couple', 'Family'].map(type => (
            <label key={type} className="flex items-center">
              <input
                type="radio"
                name="householdType"
                value={type}
                checked={householdType === type}
                onChange={(e) => setHouseholdType(e.target.value)}
                className="h-4 w-4 text-cta-blue border-gray-300 focus:ring-cta-blue"
              />
              <span className="ml-2 text-sm text-gray-600">{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading || !selectedCity}
        className="w-full bg-cta-blue text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
      >
        {isLoading ? 'Calculating...' : 'Calculate'}
      </button>
    </form>
  );
}

export default CalculatorForm;