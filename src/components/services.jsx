import React from "react";
import "../styles/services.css"
import {
  FaHome,
  FaBuilding,
  FaLeaf,
  FaPaintRoller,
  FaPencilRuler,
  FaHardHat,
  FaDraftingCompass,
} from "react-icons/fa";
import "../styles/Services.css";

const Services = () => {
  return (
    <>
      {/* ✅ Hero Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>Our Professional Services</h1>
          <p>
            We offer a complete range of architectural, interior, and construction
            solutions — combining creativity with precision.
          </p>
          <button className="hero-btn">Explore Services</button>
        </div>
      </div>

      {/* ✅ Services Section */}
      <section className="architecture-page">
        <h1 className="title">What We Offer</h1>
        <p className="description">
          Our team provides full-service design and development support — from
          concept and planning to final construction and styling.
        </p>

        <div className="features">
          <div className="feature-box">
            <FaHome className="icon" />
            <h3>Residential Design</h3>
            <p>
              Elegant and functional home designs tailored to your lifestyle and
              comfort.
            </p>
          </div>

          <div className="feature-box">
            <FaBuilding className="icon" />
            <h3>Commercial Architecture</h3>
            <p>
              Smart, efficient, and visually impressive business environments.
            </p>
          </div>

          <div className="feature-box">
            <FaLeaf className="icon" />
            <h3>Sustainable Design</h3>
            <p>
              Eco-friendly and energy-efficient solutions that respect the
              environment.
            </p>
          </div>

          <div className="feature-box">
            <FaPaintRoller className="icon" />
            <h3>Interior Finishing</h3>
            <p>
              High-quality finishes and textures to elevate your space’s
              aesthetics.
            </p>
          </div>

          <div className="feature-box">
            <FaPencilRuler className="icon" />
            <h3>Custom Design Planning</h3>
            <p>
              Personalized plans that reflect your vision and unique identity.
            </p>
          </div>

          <div className="feature-box">
            <FaHardHat className="icon" />
            <h3>Construction Management</h3>
            <p>
              Complete supervision and execution for timely, quality results.
            </p>
          </div>

          <div className="feature-box">
            <FaDraftingCompass className="icon" />
            <h3>3D Visualization</h3>
            <p>
              Realistic models and renders to help you visualize your dream
              project.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
