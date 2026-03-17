import React from 'react';

function FlightCard({ flight, onBook }) {
  const formatPrice = (price) => `$${price.toFixed(2)}`;

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4 pb-4 border-b border-gray-100">
          <div>
            <h3 className="text-lg font-bold text-gray-800">{flight.airline}</h3>
            <span className="text-sm text-gray-500">{flight.date}</span>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-purple-600">{formatPrice(flight.price)}</div>
            <span className="text-xs text-gray-500">per person</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">{flight.departureTime}</div>
              <div className="text-xs text-gray-500 mt-1">{flight.departure}</div>
            </div>
            
            <div className="flex-1 flex flex-col items-center gap-2">
              <div className="bg-gray-100 px-3 py-1 rounded-lg text-xs text-gray-600 font-semibold">{flight.duration}</div>
              <svg viewBox="0 0 100 40" className="w-full h-6 text-purple-600">
                <line x1="10" y1="20" x2="85" y2="20" stroke="currentColor" strokeWidth="2"/>
                <polygon points="85,20 80,15 80,25" fill="currentColor"/>
              </svg>
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">{flight.arrivalTime}</div>
              <div className="text-xs text-gray-500 mt-1">{flight.arrival}</div>
            </div>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-gray-100">
            <span className="text-sm text-green-600 font-semibold flex items-center gap-1">
              <span className="text-lg">✓</span> {flight.seats} seats
            </span>
            <button 
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transform transition-all duration-200"
              onClick={() => onBook(flight)}
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FlightCard;
