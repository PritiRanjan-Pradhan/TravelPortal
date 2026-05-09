import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { flightService } from '../services/flightService';
import FlightCard from '../components/FlightCard';
import { useBooking } from '../context/BookingContext';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { updateFlight } = useBooking();
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const filters = {
      from_airport: searchParams.get('from_airport') || 'DEL',
      to_airport: searchParams.get('to_airport') || 'BOM',
      departure_date: searchParams.get('departure_date') || new Date().toISOString().split('T')[0],
    };

    flightService.searchFlights(filters)
      .then(response => {
        setFlights(response.data.data || []);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch flights');
        setLoading(false);
      });
  }, [searchParams]);

  const handleFlightSelect = (flight) => {
    updateFlight(flight);
    navigate(`/flight/${flight.id}`);
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Searching for flights...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="mb-4">Available Flights</h2>
      
      {flights.length > 0 ? (
        <div className="row">
          <div className="col-lg-12">
            {flights.map(flight => (
              <FlightCard 
                key={flight.id} 
                flight={flight}
                onSelect={handleFlightSelect}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="alert alert-info">
          No flights found for your search. Please try different dates or airports.
        </div>
      )}
    </div>
  );
};

export default SearchPage;
