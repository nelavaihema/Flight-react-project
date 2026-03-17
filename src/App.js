import React, { useState } from 'react';
import './App.css';
import SearchFlight from './components/SearchFlight';
import FlightList from './components/FlightList';
import BookingConfirmation from './components/BookingConfirmation';
import BookingSuccess from './components/BookingSuccess';
import MyBookings from './components/MyBookings';
import { mockFlights } from './data/flights';

function App() {
  const [currentView, setCurrentView] = useState('search');
  const [searchParams, setSearchParams] = useState(null);
  const [filteredFlights, setFilteredFlights] = useState([]);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('flightBookings');
    return saved ? JSON.parse(saved) : [];
  });

  const handleSearch = (params) => {
    setSearchParams(params);
    
    const flights = mockFlights.filter(flight => {
      const routeMatch = 
        flight.departure === params.departure &&
        flight.arrival === params.arrival &&
        flight.date === params.departureDate;
      
      return routeMatch;
    });

    flights.sort((a, b) => a.price - b.price);
    setFilteredFlights(flights);
    setCurrentView('results');
  };

  const handleSelectFlight = (flight) => {
    setSelectedFlight(flight);
    setCurrentView('booking');
  };

  const handleConfirmBooking = (bookingData) => {
    setBookings([...bookings, bookingData]);
    localStorage.setItem('flightBookings', JSON.stringify([...bookings, bookingData]));
    setCurrentView('success');
  };

  const handleBackToSearch = () => {
    setCurrentView('search');
    setSearchParams(null);
    setFilteredFlights([]);
    setSelectedFlight(null);
  };

  const handleViewBookings = () => {
    setCurrentView('mybookings');
  };

  const handleBackFromBookings = () => {
    setCurrentView('search');
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* Navigation Bar */}
      <nav className="bg-gradient-to-r from-purple-600 via-blue-600 to-purple-700 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 py-3 sm:py-4">
          <span 
            onClick={handleBackToSearch} 
            className="text-xl sm:text-2xl md:text-3xl font-bold text-white cursor-pointer hover:scale-110 transform transition duration-200"
          >
            ✈️ SkyBooking
          </span>
          <div className="flex gap-2 sm:gap-3">
            {currentView !== 'search' && (
              <>
                <button 
                  className={`px-3 sm:px-4 py-2 rounded-lg font-semibold transition duration-200 text-xs sm:text-sm md:text-base ${
                    currentView === 'mybookings' 
                      ? 'bg-white text-purple-600' 
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                  onClick={handleViewBookings}
                >
                  📋 My Bookings ({bookings.length})
                </button>
                <button 
                  className="bg-red-500 text-white px-3 sm:px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition duration-200 text-xs sm:text-sm md:text-base"
                  onClick={handleBackToSearch}
                >
                  🔍 New Search
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-4 md:p-6">
        {currentView === 'search' && (
          <SearchFlight onSearch={handleSearch} />
        )}

        {currentView === 'results' && (
          <FlightList
            flights={filteredFlights}
            searchParams={searchParams}
            onBook={handleSelectFlight}
            onBack={handleBackToSearch}
          />
        )}

        {currentView === 'booking' && (
          <BookingConfirmation
            flight={selectedFlight}
            searchParams={searchParams}
            onConfirm={handleConfirmBooking}
            onCancel={() => setCurrentView('results')}
          />
        )}

        {currentView === 'success' && (
          <BookingSuccess
            booking={bookings[bookings.length - 1]}
            onNewSearch={handleBackToSearch}
          />
        )}

        {currentView === 'mybookings' && (
          <MyBookings
            bookings={bookings}
            onBack={handleBackFromBookings}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white text-center py-4 sm:py-6 mt-8 sm:mt-12">
        <p className="font-semibold text-sm sm:text-base">&copy; 2024 SkyBooking - Your Trusted Flight Booking Partner</p>
        <p className="text-gray-400 text-xs sm:text-sm mt-1">Safe, Secure, and Simple Flight Bookings</p>
      </footer>
    </div>
  );
}

export default App;
