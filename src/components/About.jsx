import React from 'react';
import './About.css';
import meetingImg from '../assets/images/image 348.png'; 
import laptopImg from '../assets/images/image 348 (1).png';   
import yellowLine from '../assets/svg/Vector 5.svg';
import greenShape from '../assets/svg/Rectangle 658.svg';
import polygonShape from '../assets/svg/Polygon 3.svg';
import curveShape from '../assets/svg/Vector 2517.svg';
import triangleShape from '../assets/svg/Polygon 1.svg';

function About() {
  return (
    <section className="about-section">
        <img src={curveShape} alt="" className="curve-shape" />
      
     <div className="feature-row">
        <div className="feature-content">
        <h2 className="feature-heading">
            <span className="svg-wrapper">
              <span className="text-on-top">Tomorrow</span>
              <img src={yellowLine} alt="" className="svg-bg yellow-line-a1" />
            </span>{' '}
            should <br />
            be better than{' '}
            <span className="svg-wrapper">
              <span className="text-on-top">today</span>
              <img src={greenShape} alt="" className="svg-bg green-shape-a1" />
            </span>
          </h2>
          <p className="feature-subtext">
            We are a team of strategists, designers communicators, researchers.
            Togeather, we belive that progress only happens when you refuse
            to play things safe.
          </p>
          <a href="#readmore" className="read-more">
            Read more <span className="arrow-line"></span>
          </a>
        </div>

        <div className="red-glow"></div>

        <div className="feature-image-container">
          <img src={meetingImg} alt="Team Meeting" className="feature-image" />
          <img src={polygonShape} alt="" className="polygon-shape" />
        </div>
      </div>

      <div className="feature-row reverse">
        <div className="feature-content">
          <h2 className="feature-heading">
            <span className="svg-wrapper">
              <span className="text-on-top">See</span>
              <img src={greenShape} alt="" className="svg-bg green-shape-a2" />
            </span>{' '}
            how we can <br />
            help you{' '}
            <span className="svg-wrapper">
              <span className="text-on-top">progress</span>
              <img src={yellowLine} alt="" className="svg-bg yellow-line-a2" />
            </span>
          </h2>
          <p className="feature-subtext">
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design
            digital, comms and social research.
          </p>
          <a href="#readmore" className="read-more">
            Read more <span className="arrow-line"></span>
          </a>
        </div>
        <div className="feature-image-container">
            <img src={triangleShape} alt="" className="triangle-shape" />
          <img src={laptopImg} alt="Working on Laptop" className="feature-image" />
         <img src={triangleShape} alt="" className="triangle-shape-2" />
        </div>
      </div>

    </section>
  );
}

export default About;