import React, { createContext, useContext, useState } from 'react';

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [booking, setBooking] = useState({
    flight: null,
    passengers: [],
    addOns: [],
    contact: {},
    totalAmount: 0,
  });

  const updateFlight = (flight) => {
    setBooking(prev => ({ ...prev, flight }));
  };

  const updatePassengers = (passengers) => {
    setBooking(prev => ({ ...prev, passengers }));
  };

  const updateAddOns = (addOns) => {
    setBooking(prev => ({ ...prev, addOns }));
  };

  const updateContact = (contact) => {
    setBooking(prev => ({ ...prev, contact }));
  };

  const updateTotalAmount = (totalAmount) => {
    setBooking(prev => ({ ...prev, totalAmount }));
  };

  const resetBooking = () => {
    setBooking({
      flight: null,
      passengers: [],
      addOns: [],
      contact: {},
      totalAmount: 0,
    });
  };

  return (
    <BookingContext.Provider value={{ booking, updateFlight, updatePassengers, updateAddOns, updateContact, updateTotalAmount, resetBooking }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return context;
};
