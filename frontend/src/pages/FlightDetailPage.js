import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { flightService, bookingService } from '../services/flightService';
import { useBooking } from '../context/BookingContext';
import { formatDate, formatTime, calculateDuration, formatCurrency } from '../utils/helpers';

const FlightDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { booking, updateFlight, updatePassengers } = useBooking();
  const [flight, setFlight] = useState(null);
  const [passengers, setPassengers] = useState([{ name: '', email: '', phone: '' }]);
  const [passengerCount, setPassengerCount] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    flightService.getFlightDetail(id)
      .then(response => {
        setFlight(response.data.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch flight details');
        setLoading(false);
      });
  }, [id]);

  const handlePassengerCountChange = (e) => {
    const count = parseInt(e.target.value);
    setPassengerCount(count);
    const newPassengers = Array(count).fill({}).map((_, i) => passengers[i] || { name: '', email: '', phone: '' });
    setPassengers(newPassengers);
  };

  const handlePassengerChange = (index, field, value) => {
    const newPassengers = [...passengers];
    newPassengers[index][field] = value;
    setPassengers(newPassengers);
  };

  const handleContinue = async (e) => {
    e.preventDefault();
    
    if (passengers.some(p => !p.name || !p.email || !p.phone)) {
      setError('Please fill in all passenger details');
      return;
    }

    // Create booking
    try {
      const response = await bookingService.createBooking({
        flight_id: flight.id,
        passenger_info: passengers,
        total_amount: flight.base_price * passengerCount,
      });

      const bookingId = response.data.data.id;
      updateFlight(flight);
      updatePassengers(passengers);
      navigate(`/booking/${bookingId}/addons`);
    } catch (err) {
      setError('Failed to create booking');
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!flight) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">Flight not found</div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-lg-8">
          <h2 className="mb-4">Flight Details</h2>

          {/* Flight Card */}
          <div className="card mb-4">
            <div className="card-body">
              <div className="row mb-3">
                <div className="col-md-4">
                  <p className="text-muted mb-1">Airline</p>
                  <h5>{flight.airline}</h5>
                  <small className="text-muted">{flight.flight_number}</small>
                </div>
                <div className="col-md-4">
                  <p className="text-muted mb-1">Departure</p>
                  <h5>{formatTime(flight.departure_time)}</h5>
                  <small className="text-muted">{flight.from_airport} - {formatDate(flight.departure_time)}</small>
                </div>
                <div className="col-md-4">
                  <p className="text-muted mb-1">Arrival</p>
                  <h5>{formatTime(flight.arrival_time)}</h5>
                  <small className="text-muted">{flight.to_airport} - {formatDate(flight.arrival_time)}</small>
                </div>
              </div>
              <hr />
              <div className="row">
                <div className="col-md-6">
                  <p className="mb-1"><strong>Duration:</strong> {calculateDuration(flight.departure_time, flight.arrival_time)}</p>
                  <p className="mb-0"><strong>Aircraft:</strong> {flight.aircraft_type}</p>
                </div>
                <div className="col-md-6">
                  <p className="mb-1"><strong>Available Seats:</strong> {flight.available_seats}</p>
                  <p className="mb-0"><strong>Price per Passenger:</strong> {formatCurrency(flight.base_price)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Passenger Form */}
          <div className="card">
            <div className="card-header bg-light">
              <h5 className="mb-0">Passenger Details</h5>
            </div>
            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={handleContinue}>
                <div className="mb-4">
                  <label className="form-label">Number of Passengers</label>
                  <select 
                    className="form-select"
                    value={passengerCount}
                    onChange={handlePassengerCountChange}
                  >
                    {[1, 2, 3, 4, 5, 6].map(n => (
                      <option key={n} value={n}>{n} Passenger{n > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>

                {passengers.map((passenger, index) => (
                  <div key={index} className="mb-4 p-3 border rounded">
                    <h6 className="mb-3">Passenger {index + 1}</h6>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Full Name</label>
                        <input 
                          type="text"
                          className="form-control"
                          value={passenger.name}
                          onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Email</label>
                        <input 
                          type="email"
                          className="form-control"
                          value={passenger.email}
                          onChange={(e) => handlePassengerChange(index, 'email', e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Phone</label>
                        <input 
                          type="tel"
                          className="form-control"
                          value={passenger.phone}
                          onChange={(e) => handlePassengerChange(index, 'phone', e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button type="submit" className="btn btn-primary btn-lg w-100">
                  Continue to Add-Ons <i className="bi bi-arrow-right"></i>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Price Summary */}
        <div className="col-lg-4">
          <div className="card sticky-top" style={{ top: '20px' }}>
            <div className="card-header bg-light">
              <h5 className="mb-0">Price Summary</h5>
            </div>
            <div className="card-body">
              <div className="d-flex justify-content-between mb-2">
                <span>Base Price × {passengerCount}</span>
                <span>{formatCurrency(flight.base_price * passengerCount)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Taxes & Fees</span>
                <span>{formatCurrency(flight.base_price * 0.18 * passengerCount)}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between">
                <strong>Total</strong>
                <strong className="text-primary fs-5">{formatCurrency(flight.base_price * passengerCount * 1.18)}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightDetailPage;
