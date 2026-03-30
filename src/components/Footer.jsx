import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="brand-box"></div>
          <span className="brand-text">Interiokit</span>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-socials">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">FB</a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">TW</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">IG</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Interiokit. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
