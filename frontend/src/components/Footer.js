import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light mt-5 py-4">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-3">
            <h5>Travel Portal</h5>
            <p>Your trusted travel companion for flights, hotels, and more.</p>
          </div>
          <div className="col-md-4 mb-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light-link">Home</a></li>
              <li><a href="/search" className="text-light-link">Search Flights</a></li>
              <li><a href="#" className="text-light-link">About Us</a></li>
              <li><a href="#" className="text-light-link">Contact Us</a></li>
            </ul>
          </div>
          <div className="col-md-4 mb-3">
            <h5>Contact Info</h5>
            <p>
              Email: support@travelportal.com<br/>
              Phone: +1-800-TRAVEL-1<br/>
              Address: 123 Travel St, City, Country
            </p>
          </div>
        </div>
        <hr />
        <div className="text-center">
          <p>&copy; {currentYear} Travel Portal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
