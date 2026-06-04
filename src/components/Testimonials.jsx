import React from 'react';
import './Testimonials.css';
import yellowLine from '../assets/svg/Vector 5.svg';
import greenShape from '../assets/svg/Rectangle 658.svg';
import avatar1 from '../assets/images/Ellipse 263.png';
import avatar2 from '../assets/images/Ellipse 266.png';
import avatar3 from '../assets/images/Ellipse 268.png';
import avatar4 from '../assets/images/Ellipse 267.png';
import avatar5 from '../assets/images/Ellipse 270.png';
import avatar6 from '../assets/images/Ellipse 264.png';
import avatar7 from '../assets/images/Ellipse 265.png';
import avatar8 from '../assets/images/Ellipse 269.png';

function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="testimonials-header">
        <h2 className="testimonials-heading">
          <span className="svg-wrapper">
            <span className="text-on-top">What</span>
            <img src={greenShape} alt="" className="svg-bg green-shape-testimonials" />
          </span>{' '}
          our customer <br />
          says{' '}
          <span className="svg-wrapper">
            <span className="text-on-top">About Us</span>
            <img src={yellowLine} alt="" className="svg-bg yellow-line-testimonials" />
          </span>
        </h2>
      </div>

      <div className="testimonials-wrapper">
        <div className="avatars-group left-side">
          <div className="avatar-placeholder p-1">
            <img src={avatar1} alt="Customer 1" />
          </div>
          <div className="avatar-placeholder p-2">
            <img src={avatar2} alt="Customer 2" />
          </div>
          <div className="avatar-placeholder p-3">
            <img src={avatar3} alt="Customer 3" />
          </div>
          <div className="avatar-placeholder p-4">
            <img src={avatar4} alt="Customer 4" />
          </div>
        </div>

        <div className="testimonial-card">
          <span className="quote-mark open">“</span>
          <p className="testimonial-text">
            Elementum delivered the site with inthe timeline as they requested. 
            Inthe end, the client found a 50% increase in traffic with in days since its launch. 
            They also had an impressive ability to use technologies that the company hasn't used, 
            which have also proved to be easy to use and reliable
          </p>
          <span className="quote-mark close">”</span>
        </div>

        <div className="avatars-group right-side">
          <div className="avatar-placeholder p-5">
            <img src={avatar5} alt="Customer 5" />
          </div>
          <div className="avatar-placeholder p-6">
            <img src={avatar6} alt="Customer 6" />
          </div>
          <div className="avatar-placeholder p-7">
            <img src={avatar7} alt="Customer 7" />
          </div>
          <div className="avatar-placeholder p-8">
            <img src={avatar8} alt="Customer 8" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;