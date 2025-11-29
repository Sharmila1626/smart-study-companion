import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <h1 className="logo">Smart Study Companion</h1>
          <p className="tagline">Your study assistant</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
