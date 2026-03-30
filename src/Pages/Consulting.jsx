import React from "react";
import { Link } from "react-router-dom"; // ✅ Add this import
import {
  FaLightbulb,
  FaDraftingCompass,
  FaHandsHelping,
  FaPaintBrush,
  FaCouch,
  FaTools,
  FaBuilding,
} from "react-icons/fa";
import "../styles/Consulting.css";

const Consulting = () => {
  return (
    <>
      {/* ✅ Hero Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>Professional Consulting Services</h1>
          <p>Expert design solutions that bring creativity and functionality together.</p>
           <Link to="/free-consultation">
            <button className="hero-btn">Free Consultation</button>
          </Link>
        </div>
      </div>

      {/* ✅ Consulting Details Section */}
      <section className="interior-page">
        <h1 className="title">Our Consulting Services</h1>
        <p className="description">
          We help you turn your ideas into reality through expert planning,
          modern design strategies, and professional guidance.
        </p>

        <div className="features">
          <div className="feature-box">
            <FaLightbulb className="icon" />
            <h3>Creative Design Ideas</h3>
            <p>Innovative design guidance for modern and stylish results.</p>
          </div>

          <div className="feature-box">
            <FaDraftingCompass className="icon" />
            <h3>Space Planning</h3>
            <p>Organized layout planning to increase comfort and usability.</p>
          </div>

          <div className="feature-box">
            <FaHandsHelping className="icon" />
            <h3>Project Support</h3>
            <p>Complete project supervision and expert advice.</p>
          </div>

          <div className="feature-box">
            <FaPaintBrush className="icon" />
            <h3>Color Theme Guidance</h3>
            <p>Perfect color combinations that fit your personality.</p>
          </div>

          <div className="feature-box">
            <FaCouch className="icon" />
            <h3>Furniture Selection</h3>
            <p>Helping you choose functional and stylish furniture.</p>
          </div>

          <div className="feature-box">
            <FaTools className="icon" />
            <h3>Material Advice</h3>
            <p>High-quality material selection for durability.</p>
          </div>

          <div className="feature-box">
            <FaBuilding className="icon" />
            <h3>Renovation Planning</h3>
            <p>Professional guidance for renovation and remodeling.</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Consulting;
