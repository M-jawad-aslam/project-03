import React from "react";
import "../styles/HeroBanner.css";

const HeroBanner = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Transform Your Space With Style</h1>
        <p>
          Premium interior design that blends elegance, comfort, and functionality
          to create spaces you’ll love.
        </p>
        <button className="hero-btn">Get Started</button>
      </div>
    </section>
  );
};

export default HeroBanner;
