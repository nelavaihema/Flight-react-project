import React from 'react';

function BookingSuccess({ booking, onNewSearch }) {
  const totalPrice = booking.totalPrice * 1.12; // Including taxes

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 lg:p-12 max-w-2xl w-full text-center">
        <div className="text-4xl sm:text-6xl mb-4 animate-bounce">✓</div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-600 mb-3">Booking Confirmed!</h1>
        <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-6 sm:mb-8">
          Your flight has been successfully booked. A confirmation email has been sent to your inbox.
        </p>

        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl p-4 sm:p-6 mb-6 sm:mb-8">
          <p className="text-xs sm:text-sm font-semibold mb-1">Booking Reference</p>
          <p className="text-xl sm:text-2xl md:text-3xl font-bold tracking-widest font-mono">{booking.bookingId}</p>
        </div>

        <div className="space-y-4 sm:space-y-6 text-left">
          <div className="bg-gray-50 rounded-xl p-4 sm:p-6 border border-gray-200">
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Flight Details</h3>
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:justify-between text-gray-700">
                <span className="text-gray-600 text-sm sm:text-base">Airline:</span>
                <span className="font-semibold text-gray-800 text-sm sm:text-base">{booking.flight.airline}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between text-gray-700">
                <span className="text-gray-600 text-sm sm:text-base">Route:</span>
                <span className="font-semibold text-gray-800 text-sm sm:text-base">{booking.flight.departure} → {booking.flight.arrival}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between text-gray-700">
                <span className="text-gray-600 text-sm sm:text-base">Date & Time:</span>
                <span className="font-semibold text-gray-800 text-sm sm:text-base">{booking.flight.date} at {booking.flight.departureTime}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between text-gray-700">
                <span className="text-gray-600 text-sm sm:text-base">Duration:</span>
                <span className="font-semibold text-gray-800 text-sm sm:text-base">{booking.flight.duration}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between pt-3 border-t border-gray-300 text-gray-700">
                <span className="text-gray-600 text-sm sm:text-base">Passengers:</span>
                <span className="font-semibold text-gray-800 text-sm sm:text-base">{booking.passengers.length}</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 sm:p-6 border border-gray-200">
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Passengers</h3>
            <ul className="space-y-2">
              {booking.passengers.map((passenger, index) => (
                <li key={index} className="text-gray-700 text-sm sm:text-base">
                  {index + 1}. <span className="font-semibold">{passenger.firstName} {passenger.lastName}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-r from-purple-100 to-blue-100 border-2 border-purple-300 rounded-xl p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-700 mb-2">
              <span className="text-lg sm:text-2xl mr-2">📧</span>
              A detailed confirmation email with your e-ticket and boarding pass information has been sent.
            </p>
            <p className="text-xs sm:text-sm text-gray-700">
              <span className="text-lg sm:text-2xl mr-2">📱</span>
              You can also access this booking from your account dashboard.
            </p>
          </div>

          <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-4 sm:p-6">
            <p className="font-bold text-gray-800 text-base sm:text-lg">Total Amount Paid: <span className="text-purple-600">${totalPrice.toFixed(2)}</span></p>
          </div>
        </div>

        <button 
          onClick={onNewSearch}
          className="w-full mt-6 sm:mt-8 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-lg hover:shadow-lg hover:scale-105 transform transition duration-200 text-base sm:text-lg"
        >
          Book Another Flight
        </button>
      </div>
    </div>
  );
}

export default BookingSuccess;
