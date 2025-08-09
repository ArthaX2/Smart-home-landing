import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container apple-navbar">
        <div className="navbar-menu apple-navbar-menu">
          <a href="/" className="nav-link">Home</a>
          <a href="/temperature" className="nav-link">Temperature</a>
        </div>
        <a href="/" className="brand-logo apple-logo">
          <img src="https://cdn.freelogovectors.net/wp-content/uploads/2023/09/loewe_logo-freelogovectors.net_.png" alt="Logo" className="navbar-logo" style={{height: '32px', marginRight: '0', verticalAlign: 'middle'}} />
        </a>
        <div className="navbar-menu apple-navbar-menu">
          <a href="/contact" className="nav-link">Contact</a>
          <a href="/about" className="nav-link">About</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 