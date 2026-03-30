import React from 'react'// place your image here
import { Link } from 'react-router-dom'
import HeroBanner from "../Pages/HeroBanner";

export default function Hero() {
  return <>
    <HeroBanner>
    <header className="hero">
      <div className="hero-overlay" />

      <div className="hero-inner">
        <h1 className="hero-title">Interior<br/>Design</h1>
        <p className="hero-sub">Cursus senectus consequat gravida eget rutrum nostra accumsan nec velit class habitant</p>
        <Link to="/services" className="hero-cta">Discover More</Link>
      </div>
      <div className="hero-footer-links">home &nbsp; • &nbsp; about us &nbsp; • &nbsp; services &nbsp; • &nbsp; portfolio</div>
    </header>
  </HeroBanner>
  </>
}

