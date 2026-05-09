import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { formatCurrency } from '../utils/helpers';

const ContactPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { booking, updateContact } = useBooking();
  const [contactInfo, setContactInfo] = useState({
    full_name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postal_code: '',
    country: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleContinue = (e) => {
    e.preventDefault();
    
    if (!contactInfo.full_name || !contactInfo.email || !contactInfo.phone || !contactInfo.address) {
      setError('Please fill in all required fields');
      return;
    }

    updateContact(contactInfo);
    navigate(`/booking/${id}/payment`);
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4">Contact & Address Information</h2>

      <div className="row">
        <div className="col-lg-8">
          <div className="card">
            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={handleContinue}>
                <h5 className="mb-3">Contact Details</h5>
                
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Full Name *</label>
                    <input 
                      type="text"
                      className="form-control"
                      name="full_name"
                      value={contactInfo.full_name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Email *</label>
                    <input 
                      type="email"
                      className="form-control"
                      name="email"
                      value={contactInfo.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Phone Number *</label>
                    <input 
                      type="tel"
                      className="form-control"
                      name="phone"
                      value={contactInfo.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <h5 className="mb-3 mt-4">Address</h5>

                <div className="mb-3">
                  <label className="form-label">Street Address *</label>
                  <input 
                    type="text"
                    className="form-control"
                    name="address"
                    value={contactInfo.address}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">City</label>
                    <input 
                      type="text"
                      className="form-control"
                      name="city"
                      value={contactInfo.city}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Postal Code</label>
                    <input 
                      type="text"
                      className="form-control"
                      name="postal_code"
                      value={contactInfo.postal_code}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label">Country</label>
                  <input 
                    type="text"
                    className="form-control"
                    name="country"
                    value={contactInfo.country}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-lg w-100">
                  Continue to Payment <i className="bi bi-arrow-right"></i>
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card sticky-top" style={{ top: '20px' }}>
            <div className="card-header bg-light">
              <h5 className="mb-0">Booking Summary</h5>
            </div>
            <div className="card-body">
              <p className="text-muted mb-1">Passengers</p>
              <p className="mb-3">{booking.passengers.length}</p>

              <p className="text-muted mb-1">Add-Ons</p>
              <p className="mb-3">{booking.addOns.length} selected</p>

              <hr />

              <div className="d-flex justify-content-between">
                <strong>Total Amount</strong>
                <strong className="text-primary fs-5">{formatCurrency(booking.totalAmount)}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
