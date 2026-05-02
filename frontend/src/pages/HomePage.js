import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { flightService } from '../services/flightService';
import FlightCard from '../components/FlightCard';
import { useBooking } from '../context/BookingContext';
import { formatDate } from '../utils/helpers';

const HomePage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useState({
    from_airport: 'DEL',
    to_airport: 'BOM',
    departure_date: new Date().toISOString().split('T')[0],
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchParams(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const query = new URLSearchParams(searchParams).toString();
    navigate(`/search?${query}`);
  };
console.log('HomePage rendered with searchParams:', searchParams);
  return (
    <div className="bg-light py-5">
      <div className="container">
        {/* Hero Section */}
        <div className="row mb-5">
          <div className="col-lg-12">
            <h1 className="display-4 fw-bold text-center mb-3">Find Your Perfect Flight</h1>
            <p className="text-center text-muted fs-5">Book flights, hotels, and more at the best prices</p>
          </div>
        </div>

        {/* Search Form */}
        <div className="row mb-5">
          <div className="col-lg-8 mx-auto">
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <form onSubmit={handleSearch}>
                  <div className="row g-3">
                    <div className="col-md-3">
                      <label className="form-label">From</label>
                      <input 
                        type="text" 
                        className="form-control"
                        name="from_airport"
                        value={searchParams.from_airport}
                        onChange={handleInputChange}
                        placeholder="DEL"
                      />
                    </div>
                    <div className="col-md-3">
                      <label className="form-label">To</label>
                      <input 
                        type="text" 
                        className="form-control"
                        name="to_airport"
                        value={searchParams.to_airport}
                        onChange={handleInputChange}
                        placeholder="BOM"
                      />
                    </div>
                    <div className="col-md-3">
                      <label className="form-label">Departure</label>
                      <input 
                        type="date" 
                        className="form-control"
                        name="departure_date"
                        value={searchParams.departure_date}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="col-md-3 d-flex align-items-end">
                      <button type="submit" className="btn btn-primary w-100">
                        <i className="bi bi-search"></i> Search Flights
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="row text-center">
          <div className="col-md-3 mb-4">
            <div className="feature-box">
              <i className="bi bi-check-circle fs-1 text-primary mb-3"></i>
              <h5>Best Prices</h5>
              <p className="text-muted">Compare and find the best deals</p>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="feature-box">
              <i className="bi bi-shield-check fs-1 text-primary mb-3"></i>
              <h5>Secure Booking</h5>
              <p className="text-muted">Safe and secure payment options</p>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="feature-box">
              <i className="bi bi-headset fs-1 text-primary mb-3"></i>
              <h5>24/7 Support</h5>
              <p className="text-muted">Round-the-clock customer support</p>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="feature-box">
              <i className="bi bi-gift fs-1 text-primary mb-3"></i>
              <h5>Best Deals</h5>
              <p className="text-muted">Exclusive offers and discounts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
