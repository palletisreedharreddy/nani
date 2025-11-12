import React, { useState, useRef } from 'react';

const Header = ({ showContent }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef(null);

  const handleNavClick = (section) => {
    showContent(section);
    setIsMenuOpen(false); // Close menu on navigation on mobile
  };

  return (
    <header className="main-header" ref={headerRef}>
      <div className="carnor">
        <img src="image5.jpg" alt="Company Logo" />
        <p>RS Infra</p>
      </div>
      <button className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>☰</button>
      <div className="banner">
        <nav className={`nav-buttons ${isMenuOpen ? 'show' : ''}`} id="navButtons">
          <button onClick={() => handleNavClick('home')}>Home</button>
          
          <div className="dropdown">
            <button onClick={() => handleNavClick('About Us')}>About Us</button>
            <div className="dropdown-content">
              <div onClick={() => handleNavClick('who')}>Who We Are</div>
              <div onClick={() => handleNavClick('vision')}>Vision & Values</div>
            </div>
          </div>
          
          <div className="sectors">
            <button onClick={() => handleNavClick('Sectors')}>Sectors</button>
            <div className="sectors-content">
              <div onClick={() => handleNavClick('urban')}>Urban Area Infrastructure</div>
              <div onClick={() => handleNavClick('water')}>Water Projects</div>
              <div onClick={() => handleNavClick('transportation')}>Transportation</div>
              <div onClick={() => handleNavClick('hospitals')}>Hospitals & Schools</div>
              <div onClick={() => handleNavClick('earth work')}>Earth Work</div>
            </div>
          </div>
          
          <button onClick={() => handleNavClick('contact')}>Contact Us</button>
        </nav>
      </div>
    </header>
  );
};

export default Header;