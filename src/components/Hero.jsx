import React from 'react';
import './Hero.css';

import yellowLine from '../assets/svg/Vector 5.svg';
import pinkShape from '../assets/svg/Rectangle 657.svg';
import greenShape from '../assets/svg/Rectangle 658.svg';
import dShape from '../assets/svg/Ellipse 736.svg';
import rightLine1 from '../assets/svg/Vector 2510.svg';
import rightLine2 from '../assets/svg/Vector 2511.svg';

import avatar1 from '../assets/images/Ellipse 255.png';
import avatar2 from '../assets/images/Ellipse 256.png';
import avatar3 from '../assets/images/Ellipse 257.png';
import avatar4 from '../assets/images/Ellipse 258.png';
import avatar5 from '../assets/images/Ellipse 259.png';
import avatar6 from '../assets/images/Ellipse 260.png';
import avatar7 from '../assets/images/Ellipse 261.png';
import avatar8 from '../assets/images/Ellipse 262.png';


function Hero() {
  return (
    <header className="hero-section">
      <img src={rightLine1} alt="" className="side-line right-line-1" />
      <img src={rightLine2} alt="" className="side-line right-line-2" />
      {/* 1. NAVBAR */}
     <nav className="navbar">
      <div className="nav-logo">Elementum</div>
      
      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#studio">Studio</a>
        <a href="#service">Service</a>
        <a href="#blog">Blog</a>
      </div>

      <div className="nav-menu-toggle">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>

      {/* 2. HERO CONTENT */}
      <div className="hero-container">
        <h1 className="hero-heading">
          The{' '}
          <span className="svg-wrapper">
            <span className="text-on-top">thinkers</span>
            <img src={yellowLine} alt="" className="svg-bg yellow-line" />
          </span>{' '}
          and <br />
          doers were{' '}
          <span className="svg-wrapper">
            <span className="text-on-top">changing</span>
            <img src={pinkShape} alt="" className="svg-bg pink-shape" />
            <img src={dShape} alt="" className="d-shape-icon" />
          </span>{' '}
          <br />
          the{' '}
          <span className="svg-wrapper">
            <span className="text-on-top">status</span>
            <img src={greenShape} alt="" className="svg-bg green-shape" />
          </span>{' '}
          Quo with
        </h1>
        
        <p className="hero-subtext">
          We are a team of strategists, designers, communicators, and researchers. 
          Together, we solve the problems that uniquely happen when you try to change things.
        </p>

        {/* Profile photos */}
      <div className="hero-avatars">
          <div className="avatar-track">
            <img src={avatar1} alt="" className="avatar avatar-1" />
            <img src={avatar2} alt="" className="avatar avatar-2" />
            <img src={avatar3} alt="" className="avatar avatar-3" />
            <img src={avatar4} alt="" className="avatar avatar-4" />
            <img src={avatar5} alt="" className="avatar avatar-5" />
            <img src={avatar6} alt="" className="avatar avatar-6" />
            <img src={avatar7} alt="" className="avatar avatar-7" />
            <img src={avatar8} alt="" className="avatar avatar-8" />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Hero;