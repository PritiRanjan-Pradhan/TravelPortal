const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

const sendEmail = async (to, subject, html) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
    });
    return true;
  } catch (error) {
    console.error('Email sending failed:', error);
    return false;
  }
};

const sendBookingConfirmation = async (email, bookingDetails) => {
  const html = `
    <h2>Booking Confirmation</h2>
    <p>Dear ${bookingDetails.passengerName},</p>
    <p>Your flight booking has been confirmed!</p>
    <p><strong>Booking Reference:</strong> ${bookingDetails.bookingRef}</p>
    <p><strong>Flight:</strong> ${bookingDetails.airline} ${bookingDetails.flightNumber}</p>
    <p><strong>Departure:</strong> ${bookingDetails.departure} at ${bookingDetails.departureTime}</p>
    <p><strong>Arrival:</strong> ${bookingDetails.arrival} at ${bookingDetails.arrivalTime}</p>
    <p><strong>Total Amount:</strong> $${bookingDetails.totalAmount}</p>
    <p>Thank you for booking with us!</p>
  `;

  return sendEmail(email, 'Flight Booking Confirmation', html);
};

module.exports = {
  sendEmail,
  sendBookingConfirmation,
};
