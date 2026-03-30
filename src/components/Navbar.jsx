import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState({
    services: false,
    portfolio: false,
    pages: false,
  });
  const containerRef = useRef();

  // close dropdowns when clicking outside
  useEffect(() => {
    function onDoc(e) {
      if (!containerRef.current?.contains(e.target)) {
        setOpen({ services: false, portfolio: false, pages: false });
      }
    }
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  return (
    <nav className="navbar" ref={containerRef}>
      <div className="nav-inner">
        <div className="brand">
          <div className="brand-box" />
          <div className="brand-text">interiokit</div>
        </div>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About us</Link></li>

          {/* Services Dropdown */}
          <li className="dropdown">
            <button
              onClick={() =>
                setOpen((s) => ({ ...s, services: !s.services }))
              }
              className="drop-btn"
            >
              Services ▾
            </button>
            <div className={`dropdown-menu ${open.services ? "show" : ""}`}>
              <Link to="/services/interior">Interior Design</Link>
              <Link to="/services/architecture">Architecture</Link>
              <Link to="/services/consulting">Consulting</Link>
            </div>
          </li>

          {/* Portfolio Dropdown */}
          <li className="dropdown">
            <button
              onClick={() =>
                setOpen((s) => ({ ...s, portfolio: !s.portfolio }))
              }
              className="drop-btn"
            >
              Portfolio ▾
            </button>
            <div className={`dropdown-menu ${open.portfolio ? "show" : ""}`}>
              <Link to="/portfolio/residential">Residential</Link>
              <Link to="/portfolio/commercial">Commercial</Link>
            </div>
          </li>

          <li><Link to="/contact">Contact us</Link></li>

          {/* Pages Dropdown */}
          <li className="dropdown">
            <button
              onClick={() => setOpen((s) => ({ ...s, pages: !s.pages }))}
              className="drop-btn"
            >
              Pages ▾
            </button>
            <div className={`dropdown-menu ${open.pages ? "show" : ""}`}>
              <Link to="/pages/team">Team</Link>
              <Link to="/pages/faq">FAQ</Link>
            </div>
          </li>
        </ul>

        <div className="cta">
          <Link to="/free-consultation">
            <button className="hero-btn">Free Consultation</button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
