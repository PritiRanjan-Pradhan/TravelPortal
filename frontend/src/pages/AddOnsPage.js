import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AddOnCard from '../components/AddOnCard';
import { useBooking } from '../context/BookingContext';
import { formatCurrency } from '../utils/helpers';

const AddOnsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { booking, updateAddOns, updateTotalAmount } = useBooking();
  const [selectedAddOns, setSelectedAddOns] = useState([]);

  const availableAddOns = [
    {
      id: 1,
      name: 'Extra Baggage',
      description: 'Additional 20kg baggage',
      price: 1500,
      type: 'baggage',
    },
    {
      id: 2,
      name: 'Seat Selection',
      description: 'Choose your preferred seat',
      price: 500,
      type: 'seat',
    },
    {
      id: 3,
      name: 'Meal Package',
      description: 'Complimentary meals and beverages',
      price: 800,
      type: 'meal',
    },
    {
      id: 4,
      name: 'Travel Insurance',
      description: 'Comprehensive travel protection',
      price: 2000,
      type: 'insurance',
    },
  ];

  const handleAddOn = (addon) => {
    setSelectedAddOns([...selectedAddOns, addon]);
  };

  const handleRemoveAddOn = (index) => {
    setSelectedAddOns(selectedAddOns.filter((_, i) => i !== index));
  };

  const handleContinue = () => {
    updateAddOns(selectedAddOns);
    const totalAddOnsPrice = selectedAddOns.reduce((sum, addon) => sum + addon.price, 0);
    const total = booking.flight.base_price * booking.passengers.length * 1.18 + totalAddOnsPrice;
    updateTotalAmount(total);
    navigate(`/booking/${id}/contact`);
  };

  const totalAddOnsPrice = selectedAddOns.reduce((sum, addon) => sum + addon.price, 0);

  return (
    <div className="container py-5">
      <h2 className="mb-4">Add-On Services</h2>

      <div className="row">
        <div className="col-lg-8">
          <h5 className="mb-3">Available Add-Ons</h5>
          <div className="row g-3 mb-4">
            {availableAddOns.map(addon => (
              <div key={addon.id} className="col-md-6">
                <AddOnCard addon={addon} onAdd={handleAddOn} />
              </div>
            ))}
          </div>

          {selectedAddOns.length > 0 && (
            <div className="card">
              <div className="card-header bg-light">
                <h5 className="mb-0">Selected Add-Ons</h5>
              </div>
              <div className="card-body">
                <div className="list-group">
                  {selectedAddOns.map((addon, index) => (
                    <div key={index} className="list-group-item d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="mb-0">{addon.name}</h6>
                        <small className="text-muted">{addon.description}</small>
                      </div>
                      <div>
                        <span className="badge bg-primary me-2">{formatCurrency(addon.price)}</span>
                        <button 
                          className="btn btn-sm btn-danger"
                          onClick={() => handleRemoveAddOn(index)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="col-lg-4">
          <div className="card sticky-top" style={{ top: '20px' }}>
            <div className="card-header bg-light">
              <h5 className="mb-0">Price Summary</h5>
            </div>
            <div className="card-body">
              <p className="text-muted mb-2">Flight Total:</p>
              <p className="mb-3">{formatCurrency(booking.flight.base_price * booking.passengers.length * 1.18)}</p>
              
              <p className="text-muted mb-2">Add-Ons ({selectedAddOns.length}):</p>
              <p className="mb-3">{formatCurrency(totalAddOnsPrice)}</p>
              
              <hr />
              
              <div className="d-flex justify-content-between">
                <strong>Total Amount</strong>
                <strong className="text-primary fs-5">
                  {formatCurrency(booking.flight.base_price * booking.passengers.length * 1.18 + totalAddOnsPrice)}
                </strong>
              </div>
            </div>
          </div>

          <button 
            className="btn btn-primary btn-lg w-100 mt-3"
            onClick={handleContinue}
          >
            Continue to Contact <i className="bi bi-arrow-right"></i>
          </button>

          <button 
            className="btn btn-outline-secondary btn-lg w-100 mt-2"
            onClick={() => navigate(-1)}
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddOnsPage;
