import React, { useState } from 'react';

function BookingConfirmation({ flight, searchParams, onConfirm, onCancel }) {
  const [passengerInfo, setPassengerInfo] = useState(
    Array(searchParams.passengers).fill(null).map(() => ({
      firstName: '',
      lastName: '',
      email: '',
      phone: ''
    }))
  );

  const [agreeTerms, setAgreeTerms] = useState(false);

  const handlePassengerChange = (index, field, value) => {
    const updated = [...passengerInfo];
    updated[index][field] = value;
    setPassengerInfo(updated);
  };

  const totalPrice = flight.price * searchParams.passengers;

  const handleConfirmBooking = () => {
    if (!agreeTerms) {
      alert('Please agree to the terms and conditions');
      return;
    }
    
    const isComplete = passengerInfo.every(p => 
      p.firstName && p.lastName && p.email && p.phone
    );

    if (!isComplete) {
      alert('Please fill in all passenger details');
      return;
    }

    const bookingData = {
      flight,
      passengers: passengerInfo,
      bookingId: 'BK' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      bookingDate: new Date().toISOString(),
      totalPrice
    };

    onConfirm(bookingData);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <button 
        onClick={onCancel}
        className="mb-4 sm:mb-6 bg-gray-100 border-2 border-gray-300 px-3 sm:px-4 py-2 rounded-lg font-semibold text-gray-700 hover:bg-gray-200 transition text-sm sm:text-base"
      >
        ← Change Flight
      </button>

      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6 sm:mb-8">Complete Your Booking</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Flight Summary */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 border border-gray-100">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-4 pb-3 border-b border-gray-200">Flight Summary</h3>
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:justify-between text-gray-700">
                <span className="font-semibold text-sm sm:text-base">Flight:</span>
                <span className="text-gray-600 text-sm sm:text-base">{flight.airline}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between text-gray-700">
                <span className="font-semibold text-sm sm:text-base">Route:</span>
                <span className="text-gray-600 text-sm sm:text-base">{flight.departure} → {flight.arrival}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between text-gray-700">
                <span className="font-semibold text-sm sm:text-base">Date & Time:</span>
                <span className="text-gray-600 text-sm sm:text-base">{flight.date} at {flight.departureTime}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between text-gray-700">
                <span className="font-semibold text-sm sm:text-base">Duration:</span>
                <span className="text-gray-600 text-sm sm:text-base">{flight.duration}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between text-gray-700">
                <span className="font-semibold text-sm sm:text-base">Passengers:</span>
                <span className="text-gray-600 text-sm sm:text-base">{searchParams.passengers}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between text-gray-700 pt-2 border-t border-gray-200">
                <span className="font-semibold text-sm sm:text-base">Price per person:</span>
                <span className="font-bold text-purple-600 text-sm sm:text-base">${flight.price.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Passenger Details */}
          <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 border border-gray-100">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-4 sm:mb-6 pb-3 border-b border-gray-200">Passenger Details</h3>
            <div className="space-y-4 sm:space-y-6">
              {passengerInfo.map((passenger, index) => (
                <div key={index} className="pb-4 sm:pb-6 border-b border-gray-100 last:pb-0 last:border-0">
                  <h4 className="text-base sm:text-lg font-bold text-purple-600 mb-3 sm:mb-4">Passenger {index + 1}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block font-semibold text-gray-700 mb-2 text-sm">First Name *</label>
                      <input
                        type="text"
                        value={passenger.firstName}
                        onChange={(e) => handlePassengerChange(index, 'firstName', e.target.value)}
                        placeholder="Enter first name"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition text-sm sm:text-base"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-gray-700 mb-2 text-sm">Last Name *</label>
                      <input
                        type="text"
                        value={passenger.lastName}
                        onChange={(e) => handlePassengerChange(index, 'lastName', e.target.value)}
                        placeholder="Enter last name"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition text-sm sm:text-base"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-gray-700 mb-2 text-sm">Email *</label>
                      <input
                        type="email"
                        value={passenger.email}
                        onChange={(e) => handlePassengerChange(index, 'email', e.target.value)}
                        placeholder="Enter email"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition text-sm sm:text-base"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-gray-700 mb-2 text-sm">Phone *</label>
                      <input
                        type="tel"
                        value={passenger.phone}
                        onChange={(e) => handlePassengerChange(index, 'phone', e.target.value)}
                        placeholder="Enter phone number"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition text-sm sm:text-base"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Price Summary Sidebar */}
        <div className="space-y-4 sm:space-y-6">
          <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 border border-gray-100 sticky top-6">
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 pb-3 border-b border-gray-200">Price Summary</h3>
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:justify-between text-gray-700 text-sm">
                <span>Subtotal ({searchParams.passengers} × ${flight.price.toFixed(2)}):</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between text-gray-700 text-sm">
                <span>Taxes & Fees (12%):</span>
                <span>${(totalPrice * 0.12).toFixed(2)}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between font-bold text-lg text-white bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-3 rounded-lg mt-4">
                <span>Total:</span>
                <span>${(totalPrice * 1.12).toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-4 sm:mt-6 bg-blue-50 border-2 border-blue-200 rounded-lg p-3 sm:p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 accent-purple-600 cursor-pointer"
                />
                <span className="text-xs sm:text-sm text-gray-700">
                  I agree to the <span className="font-semibold">terms and conditions</span> and <span className="font-semibold">privacy policy</span>
                </span>
              </label>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-4 sm:mt-6">
              <button 
                onClick={onCancel}
                className="flex-1 bg-gray-100 text-gray-700 border-2 border-gray-300 px-3 sm:px-4 py-2 sm:py-3 rounded-lg font-semibold hover:bg-gray-200 transition text-sm sm:text-base"
              >
                Cancel
              </button>
              <button 
                onClick={handleConfirmBooking}
                disabled={!agreeTerms}
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 sm:px-4 py-2 sm:py-3 rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingConfirmation;
