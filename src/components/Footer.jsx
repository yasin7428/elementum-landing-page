import React from 'react';
import './Footer.css';
import errorShape from '../assets/svg/Vector 2519.svg';

function Footer() {
  return (
    <footer className="footer-section">
        <img src={errorShape} alt="" className="error-shape" />
          <img src={errorShape} alt="" className="error-shape" />
      
      <div className="newsletter-container">
        <h2 className="newsletter-heading">
          Subscribe to <br /> our newsletter
        </h2>
        <p className="newsletter-subtext">
          To make your stay special and even more memorable
        </p>
        <button className="subscribe-btn">Subscribe Now</button>
      </div>

      <hr className="footer-divider" />

      <div className="footer-links-container">
        <div className="footer-column">
          <h3>Company</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#studio">Studio</a></li>
            <li><a href="#service">Service</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Terms & Policies</h3>
          <ul>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms & Conditions</a></li>
            <li><a href="#explore">Explore</a></li>
            <li><a href="#accessibility">Accessibility</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Follow Us</h3>
          <ul>
            <li><a href="#instagram">Instagram</a></li>
            <li><a href="#linkedin">LinkedIn</a></li>
            <li><a href="#youtube">Youtube</a></li>
            <li><a href="#twitter">Twitter</a></li>
          </ul>
        </div>

        <div className="footer-column contact-info">
          <h3>Terms & Policies</h3>
          <p>1498w Fluton ste, STE <br /> 2D Chicgo, IL 63867.</p>
          <p>(123) 456789000</p>
          <p><a href="mailto:info@elementum.com">info@elementum.com</a></p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>©2023 Elementum. All rights reserved</p>
      </div>

    </footer>
  );
}

export default Footer;