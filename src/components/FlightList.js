import React from 'react';
import FlightCard from './FlightCard';

function FlightList({ flights, searchParams, onBook, onBack }) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 flex-wrap">
          <button 
            onClick={onBack}
            className="bg-gray-100 border-2 border-gray-300 px-4 py-2 rounded-lg font-semibold text-gray-700 hover:bg-gray-200 hover:border-gray-400 transition duration-200"
          >
            ← Back to Search
          </button>
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-gray-800">Flight Results</h2>
            <p className="text-gray-600 mt-1">
              {searchParams.departure} → {searchParams.arrival}
              <span className="ml-2 inline-block bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">
                {searchParams.departureDate}
              </span>
            </p>
          </div>
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-bold whitespace-nowrap">
            {flights.length} flight{flights.length !== 1 ? 's' : ''} found
          </div>
        </div>
      </div>

      {flights.length === 0 ? (
        <div className="bg-white rounded-xl p-16 text-center shadow-md border border-gray-100">
          <p className="text-xl text-gray-600">No flights found. Try adjusting your search criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {flights.map(flight => (
            <FlightCard
              key={flight.id}
              flight={flight}
              onBook={onBook}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default FlightList;
