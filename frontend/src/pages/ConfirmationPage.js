import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { bookingService } from '../services/flightService';
import { useBooking } from '../context/BookingContext';
import { formatDate, formatTime, formatCurrency } from '../utils/helpers';

const ConfirmationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { resetBooking } = useBooking();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    bookingService.getBookingDetail(id)
      .then(response => {
        setBooking(response.data.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch booking details');
        setLoading(false);
      });
  }, [id]);

  const handleNewBooking = () => {
    resetBooking();
    navigate('/');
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

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          {/* Success Message */}
          <div className="alert alert-success" role="alert">
            <div className="text-center mb-3">
              <i className="bi bi-check-circle" style={{ fontSize: '3rem', color: '#28a745' }}></i>
            </div>
            <h4 className="alert-heading">Booking Confirmed!</h4>
            <p>
              Your flight booking has been confirmed. A confirmation email has been sent to your email address.
            </p>
          </div>

          {/* Booking Details */}
          <div className="card mb-4">
            <div className="card-header bg-light">
              <h5 className="mb-0">Booking Reference</h5>
            </div>
            <div className="card-body text-center">
              <h2 className="text-primary">{booking?.booking_reference}</h2>
              <p className="text-muted">Save this reference for your records</p>
            </div>
          </div>

          {/* Flight Details */}
          <div className="card mb-4">
            <div className="card-header bg-light">
              <h5 className="mb-0">Flight Details</h5>
            </div>
            <div className="card-body">
              <div className="row mb-3">
                <div className="col-md-6">
                  <p className="text-muted mb-1">Airline</p>
                  <p className="mb-0"><strong>{booking?.airline} {booking?.flight_number}</strong></p>
                </div>
                <div className="col-md-6">
                  <p className="text-muted mb-1">Booking Status</p>
                  <p className="mb-0">
                    <span className="badge bg-success">{booking?.booking_status?.toUpperCase()}</span>
                  </p>
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-6">
                  <p className="text-muted mb-1">Departure</p>
                  <p className="mb-0">
                    <strong>{booking?.from_airport}</strong> - {formatDate(booking?.departure_time)}
                  </p>
                  <p className="mb-0">{formatTime(booking?.departure_time)}</p>
                </div>
                <div className="col-md-6">
                  <p className="text-muted mb-1">Arrival</p>
                  <p className="mb-0">
                    <strong>{booking?.to_airport}</strong> - {formatDate(booking?.arrival_time)}
                  </p>
                  <p className="mb-0">{formatTime(booking?.arrival_time)}</p>
                </div>
              </div>

              <hr />

              <div className="row">
                <div className="col-md-6">
                  <p className="text-muted mb-1">Passengers</p>
                  <p className="mb-0">
                    {booking?.passenger_info?.length || 0} passenger{booking?.passenger_info?.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <div className="col-md-6">
                  <p className="text-muted mb-1">Total Amount</p>
                  <p className="mb-0"><strong>{formatCurrency(booking?.total_amount)}</strong></p>
                </div>
              </div>
            </div>
          </div>

          {/* What's Next */}
          <div className="card mb-4">
            <div className="card-header bg-light">
              <h5 className="mb-0">What's Next?</h5>
            </div>
            <div className="card-body">
              <ol>
                <li>A confirmation email has been sent to your registered email address</li>
                <li>Check in 24 hours before your scheduled departure</li>
                <li>Arrive at the airport 2-3 hours before departure</li>
                <li>Carry your booking reference and valid ID</li>
                <li>Have a safe flight!</li>
              </ol>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="d-grid gap-2">
            <button className="btn btn-primary btn-lg" onClick={handleNewBooking}>
              <i className="bi bi-plus-lg"></i> Make Another Booking
            </button>
            <button className="btn btn-outline-secondary btn-lg">
              <i className="bi bi-printer"></i> Print Confirmation
            </button>
            <button className="btn btn-outline-secondary btn-lg">
              <i className="bi bi-download"></i> Download E-Ticket
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;
