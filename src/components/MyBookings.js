import React from 'react';

function MyBookings({ bookings, onBack }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8 border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <button 
          onClick={onBack}
          className="bg-gray-100 border-2 border-gray-300 px-3 sm:px-4 py-2 rounded-lg font-semibold text-gray-700 hover:bg-gray-200 transition text-sm sm:text-base"
        >
          ← Back to Search
        </button>
        <div className="text-center sm:text-left">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">My Bookings</h2>
          <p className="text-gray-600 text-xs sm:text-sm">{bookings.length} booking{bookings.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-8 sm:p-16 text-center border border-gray-100">
          <div className="text-4xl sm:text-6xl mb-4">✈️</div>
          <p className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">No bookings yet</p>
          <p className="text-gray-600 text-sm sm:text-base">Start by searching and booking your first flight!</p>
        </div>
      ) : (
        <div className="space-y-4 sm:space-y-6">
          {bookings.map((booking, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
                  <div>
                    <h3 className="text-lg sm:text-2xl font-bold">{booking.flight.airline}</h3>
                    <p className="text-blue-100 text-xs sm:text-sm mt-1">Booking: {booking.bookingId}</p>
                  </div>
                  <div className="text-left sm:text-right text-blue-100 text-xs sm:text-sm">
                    {formatDate(booking.bookingDate)}
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
                <div className="bg-gray-50 rounded-lg p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-center">
                    <div className="text-lg sm:text-xl font-bold text-purple-600">{booking.flight.departure.split('(')[1].replace(')', '')}</div>
                    <div className="text-xs text-gray-600 mt-1">{booking.flight.departure.split('(')[0].trim()}</div>
                  </div>
                  <div className="flex-1 text-center">
                    <div className="text-xs font-semibold text-gray-600">{booking.flight.duration}</div>
                    <svg viewBox="0 0 100 40" className="w-full h-4 sm:h-6 text-purple-600 mt-1">
                      <line x1="10" y1="20" x2="85" y2="20" stroke="currentColor" strokeWidth="2"/>
                      <polygon points="85,20 80,15 80,25" fill="currentColor"/>
                    </svg>
                  </div>
                  <div className="text-center">
                    <div className="text-lg sm:text-xl font-bold text-purple-600">{booking.flight.arrival.split('(')[1].replace(')', '')}</div>
                    <div className="text-xs text-gray-600 mt-1">{booking.flight.arrival.split('(')[0].trim()}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                  <div className="bg-blue-50 rounded-lg p-3 sm:p-4">
                    <p className="text-xs text-gray-600 font-semibold">Departure</p>
                    <p className="font-bold text-gray-800 text-sm sm:text-base mt-1">{booking.flight.date}</p>
                    <p className="text-xs sm:text-sm text-purple-600">{booking.flight.departureTime}</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-3 sm:p-4">
                    <p className="text-xs text-gray-600 font-semibold">Passengers</p>
                    <p className="font-bold text-gray-800 text-lg sm:text-2xl mt-1">{booking.passengers.length}</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-3 sm:p-4">
                    <p className="text-xs text-gray-600 font-semibold">Status</p>
                    <p className="font-bold text-green-600 text-sm sm:text-lg mt-1">✓ Confirmed</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-3 sm:p-4">
                    <p className="text-xs text-gray-600 font-semibold">Total Paid</p>
                    <p className="font-bold text-purple-600 text-sm sm:text-lg mt-1">${(booking.totalPrice * 1.12).toFixed(2)}</p>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <p className="font-semibold text-gray-800 mb-2 text-sm sm:text-base">Passengers:</p>
                  <div className="flex gap-2 flex-wrap">
                    {booking.passengers.map((p, i) => (
                      <span key={i} className="bg-gray-100 text-gray-700 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm">
                        {p.firstName} {p.lastName}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookings;
