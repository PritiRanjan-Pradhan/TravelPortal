import React, { useState } from 'react';
import { formatDate, formatTime, calculateDuration, formatCurrency } from '../utils/helpers';

const FlightCard = ({ flight, onSelect }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="card mb-3 flight-card">
      <div className="card-body">
        <div className="row align-items-center">
          <div className="col-md-2">
            <h6 className="card-title">{flight.airline}</h6>
            <small className="text-muted">{flight.flight_number}</small>
          </div>
          <div className="col-md-3">
            <div className="flight-time">
              <strong>{formatTime(flight.departure_time)}</strong>
              <small className="text-muted d-block">{flight.from_airport}</small>
            </div>
          </div>
          <div className="col-md-2 text-center">
            <small className="text-muted">{calculateDuration(flight.departure_time, flight.arrival_time)}</small>
            <div className="flight-duration-line"></div>
          </div>
          <div className="col-md-3">
            <div className="flight-time text-end">
              <strong>{formatTime(flight.arrival_time)}</strong>
              <small className="text-muted d-block">{flight.to_airport}</small>
            </div>
          </div>
          <div className="col-md-2 text-end">
            <h5 className="text-primary">{formatCurrency(flight.base_price)}</h5>
            <button 
              className="btn btn-sm btn-primary"
              onClick={() => onSelect(flight)}
            >
              Select
            </button>
          </div>
        </div>
        
        <button 
          className="btn btn-link btn-sm mt-2"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? 'Hide details' : 'Show details'}
        </button>

        {isExpanded && (
          <div className="mt-3 pt-3 border-top">
            <p className="mb-1"><strong>Aircraft:</strong> {flight.aircraft_type}</p>
            <p className="mb-1"><strong>Available Seats:</strong> {flight.available_seats}</p>
            <p className="mb-1"><strong>Departure:</strong> {formatDate(flight.departure_time)} at {formatTime(flight.departure_time)}</p>
            <p className="mb-0"><strong>Arrival:</strong> {formatDate(flight.arrival_time)} at {formatTime(flight.arrival_time)}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FlightCard;
