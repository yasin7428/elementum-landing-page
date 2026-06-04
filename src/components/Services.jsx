import React from 'react';
import './Services.css';
import curveShape from '../assets/svg/Vector 2516.svg';
import yellowLine from '../assets/svg/Vector 5.svg';
import greenShape from '../assets/svg/Rectangle 658.svg';

function Services() {
  return (
    <section className="services-section">
        <img src={curveShape} alt="" className="services-curve-shape" />
      <div className="services-header">
       <h2 className="services-heading">
          What we{' '}
          <span className="svg-wrapper">
            <span className="text-on-top">can</span>
            <img src={greenShape} alt="" className="svg-bg green-shape-services" />
          </span>{' '}
          <br />
          <span className="svg-wrapper">
            <span className="text-on-top">offer</span>
            <img src={yellowLine} alt="" className="svg-bg yellow-line-services" />
          </span>{' '}
          you!
        </h2>
      </div>

      <div className="services-list">
        <div className="service-row">
          <div className="service-desc">
            Office of multiple <br /> interest content
          </div>
          <div className="service-title">
            Colaborative & partnership
          </div>
          <div className="service-arrow">
            <span className="arrow-line-btn"></span>
          </div>
        </div>

        <div className="service-row">
          <div className="service-desc">
            The hanger US Air force <br /> digital experimental
          </div>
          <div className="service-title">
            We talk about our weight
          </div>
          <div className="service-arrow">
            <span className="arrow-line-btn"></span>
          </div>
        </div>

        <div className="service-row">
          <div className="service-desc">
            Delta faucet content, <br /> social, digital
          </div>
          <div className="service-title">
            Piloting digital confidence
          </div>
          <div className="service-arrow">
            <span className="arrow-line-btn"></span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;