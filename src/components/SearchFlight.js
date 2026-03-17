import React, { useState } from 'react';

function SearchFlight({ onSearch }) {
  const [formData, setFormData] = useState({
    departure: 'New York (JFK)',
    arrival: 'London (LHR)',
    departureDate: '2024-04-15',
    returnDate: '2024-04-22',
    passengers: 1,
    tripType: 'roundtrip'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(formData);
  };

  const airports = [
    'New York (JFK)',
    'London (LHR)',
    'Paris (CDG)',
    'Tokyo (NRT)',
    'Dubai (DXB)',
    'Singapore (SIN)',
    'Los Angeles (LAX)',
    'San Francisco (SFO)',
    'Mumbai (BOM)',
    'Sydney (SYD)'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-purple-800 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 w-full max-w-4xl">
        <div className="text-center mb-6 sm:mb-8 md:mb-10">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 mb-2 sm:mb-3">
            ✈️ Flight Booking
          </h1>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg">Find and book your perfect flight</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-8 justify-center mb-6 sm:mb-8">
            <label className="flex items-center gap-2 cursor-pointer font-semibold text-gray-700 hover:text-purple-600 transition text-sm sm:text-base">
              <input
                type="radio"
                name="tripType"
                value="roundtrip"
                checked={formData.tripType === 'roundtrip'}
                onChange={handleChange}
                className="w-4 h-4 accent-purple-600 cursor-pointer"
              />
              Round Trip
            </label>
            <label className="flex items-center gap-2 cursor-pointer font-semibold text-gray-700 hover:text-purple-600 transition text-sm sm:text-base">
              <input
                type="radio"
                name="tripType"
                value="oneway"
                checked={formData.tripType === 'oneway'}
                onChange={handleChange}
                className="w-4 h-4 accent-purple-600 cursor-pointer"
              />
              One Way
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="flex flex-col">
              <label className="font-semibold text-gray-700 mb-2 text-sm">From</label>
              <select
                name="departure"
                value={formData.departure}
                onChange={handleChange}
                className="px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition duration-200 bg-white text-sm sm:text-base"
              >
                {airports.map(airport => (
                  <option key={airport} value={airport}>{airport}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col">
              <label className="font-semibold text-gray-700 mb-2 text-sm">To</label>
              <select
                name="arrival"
                value={formData.arrival}
                onChange={handleChange}
                className="px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition duration-200 bg-white text-sm sm:text-base"
              >
                {airports.map(airport => (
                  <option key={airport} value={airport}>{airport}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col">
              <label className="font-semibold text-gray-700 mb-2 text-sm">Departure</label>
              <input
                type="date"
                name="departureDate"
                value={formData.departureDate}
                onChange={handleChange}
                className="px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition duration-200 text-sm sm:text-base"
              />
            </div>

            {formData.tripType === 'roundtrip' && (
              <div className="flex flex-col">
                <label className="font-semibold text-gray-700 mb-2 text-sm">Return</label>
                <input
                  type="date"
                  name="returnDate"
                  value={formData.returnDate}
                  onChange={handleChange}
                  className="px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition duration-200 text-sm sm:text-base"
                />
              </div>
            )}

            <div className="flex flex-col">
              <label className="font-semibold text-gray-700 mb-2 text-sm">Passengers</label>
              <select
                name="passengers"
                value={formData.passengers}
                onChange={handleChange}
                className="px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition duration-200 bg-white text-sm sm:text-base"
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
                ))}
              </select>
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-lg hover:shadow-lg hover:scale-105 transform transition duration-200 text-sm sm:text-base md:text-lg"
          >
            Search Flights
          </button>
        </form>
      </div>
    </div>
  );
}

export default SearchFlight;
