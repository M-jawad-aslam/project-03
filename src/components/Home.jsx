import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

const Home = () => {
  return (
    <>
      {/* ✅ Hero Section */}
      <section className="hero-banner">
        <div className="hero-content">
          <h1>Designing the Future of Spaces</h1>
          <p>
            Innovative architecture and interior design solutions tailored to your lifestyle and business goals.
          </p>
          <Link to="/contact">
            <button className="hero-btn">Get Started</button>
          </Link>
        </div>
      </section>

      {/* ✅ About Preview */}
      <section className="home-section about-preview">
        <h2 className="title">About Our Studio</h2>
        <p className="description">
          We are a creative design firm specializing in architecture, interior design,
          and consulting. Our mission is to transform ideas into meaningful spaces that
          inspire and endure.
        </p>
        <Link to="/about" className="cta-link">Learn More →</Link>
      </section>

      {/* ✅ Services Preview */}
      <section className="home-section services-preview">
        <h2 className="title">Our Core Services</h2>
        <p className="description">
          Explore our range of professional services that bring creativity and precision together.
        </p>

        <div className="features">
          <div className="feature-box">
            <div className="icon">🏠</div>
            <h3>Interior Design</h3>
            <p>Personalized spaces that reflect your personality and lifestyle.</p>
          </div>
          <div className="feature-box">
            <div className="icon">🏢</div>
            <h3>Architecture</h3>
            <p>Innovative and sustainable structures that define modern living.</p>
          </div>
          <div className="feature-box">
            <div className="icon">💡</div>
            <h3>Consulting</h3>
            <p>Expert planning, design guidance, and project management support.</p>
          </div>
        </div>

        <Link to="/services" className="cta-link">View All Services →</Link>
      </section>

      {/* ✅ Portfolio Preview */}
      <section className="home-section portfolio-preview">
        <h2 className="title">Our Recent Projects</h2>
        <p className="description">
          A showcase of our recent architectural and interior design works that bring visions to life.
        </p>

        <div className="features">
          <div className="feature-box">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=60"
              alt="Residential"
              className="portfolio-img"
            />
            <h3>Residential Design</h3>
          </div>

          <div className="feature-box">
            <img
              src="https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=800&q=60"
              alt="Commercial"
              className="portfolio-img"
            />
            <h3>Commercial Spaces</h3>
          </div>

          <div className="feature-box">
            <img
              src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=60"
              alt="Renovation"
              className="portfolio-img"
            />
            <h3>Renovation Projects</h3>
          </div>
        </div>

        <Link to="/portfolio" className="cta-link">See Full Portfolio →</Link>
      </section>
    </>
  );
};

export default Home;
