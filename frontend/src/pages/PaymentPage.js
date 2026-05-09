import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { paymentService } from '../services/flightService';
import { useBooking } from '../context/BookingContext';
import { formatCurrency } from '../utils/helpers';

const PaymentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { booking } = useBooking();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardData, setCardData] = useState({
    cardNumber: '',
    cardName: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    setCardData(prev => ({ ...prev, [name]: value }));
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await paymentService.processPayment({
        booking_id: id,
        amount: booking.totalAmount,
        payment_method: paymentMethod,
      });

      if (response.data.data.payment_status === 'completed') {
        navigate(`/booking/${id}/confirmation`);
      } else {
        setError('Payment failed. Please try again.');
      }
    } catch (err) {
      setError('Payment processing error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4">Payment</h2>

      <div className="row">
        <div className="col-lg-8">
          <div className="card">
            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={handlePayment}>
                <h5 className="mb-3">Payment Method</h5>
                
                <div className="mb-4">
                  <div className="form-check mb-3">
                    <input 
                      className="form-check-input" 
                      type="radio" 
                      name="paymentMethod" 
                      id="card"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <label className="form-check-label" htmlFor="card">
                      Credit/Debit Card
                    </label>
                  </div>
                  <div className="form-check mb-3">
                    <input 
                      className="form-check-input" 
                      type="radio" 
                      name="paymentMethod" 
                      id="upi"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <label className="form-check-label" htmlFor="upi">
                      UPI
                    </label>
                  </div>
                  <div className="form-check">
                    <input 
                      className="form-check-input" 
                      type="radio" 
                      name="paymentMethod" 
                      id="netbanking"
                      value="netbanking"
                      checked={paymentMethod === 'netbanking'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <label className="form-check-label" htmlFor="netbanking">
                      Net Banking
                    </label>
                  </div>
                </div>

                {paymentMethod === 'card' && (
                  <>
                    <h5 className="mb-3">Card Details</h5>
                    
                    <div className="mb-3">
                      <label className="form-label">Card Number</label>
                      <input 
                        type="text"
                        className="form-control"
                        name="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={cardData.cardNumber}
                        onChange={handleCardChange}
                        maxLength="19"
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Cardholder Name</label>
                      <input 
                        type="text"
                        className="form-control"
                        name="cardName"
                        value={cardData.cardName}
                        onChange={handleCardChange}
                        required
                      />
                    </div>

                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Expiry Date</label>
                        <div className="row">
                          <div className="col-6">
                            <input 
                              type="text"
                              className="form-control"
                              name="expiryMonth"
                              placeholder="MM"
                              value={cardData.expiryMonth}
                              onChange={handleCardChange}
                              maxLength="2"
                              required
                            />
                          </div>
                          <div className="col-6">
                            <input 
                              type="text"
                              className="form-control"
                              name="expiryYear"
                              placeholder="YY"
                              value={cardData.expiryYear}
                              onChange={handleCardChange}
                              maxLength="2"
                              required
                            />
                          </div>
                        </div>
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">CVV</label>
                        <input 
                          type="text"
                          className="form-control"
                          name="cvv"
                          placeholder="123"
                          value={cardData.cvv}
                          onChange={handleCardChange}
                          maxLength="3"
                          required
                        />
                      </div>
                    </div>
                  </>
                )}

                {paymentMethod === 'upi' && (
                  <div className="alert alert-info">
                    You will be redirected to UPI payment gateway
                  </div>
                )}

                {paymentMethod === 'netbanking' && (
                  <div className="alert alert-info">
                    You will be redirected to your bank's payment gateway
                  </div>
                )}

                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg w-100"
                  disabled={loading}
                >
                  {loading ? 'Processing...' : `Pay ${formatCurrency(booking.totalAmount)}`}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card sticky-top" style={{ top: '20px' }}>
            <div className="card-header bg-light">
              <h5 className="mb-0">Order Summary</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <p className="text-muted mb-1">Flight</p>
                <p className="mb-0">{booking.flight?.airline} {booking.flight?.flight_number}</p>
              </div>

              <div className="mb-3">
                <p className="text-muted mb-1">Passengers</p>
                <p className="mb-0">{booking.passengers.length}</p>
              </div>

              <div className="mb-3">
                <p className="text-muted mb-1">Add-Ons</p>
                <p className="mb-0">{booking.addOns.length}</p>
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-2">
                <strong>Total</strong>
                <strong className="text-primary fs-5">{formatCurrency(booking.totalAmount)}</strong>
              </div>

              <div className="alert alert-success" role="alert">
                <small>Your payment is secured with 256-bit encryption</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
