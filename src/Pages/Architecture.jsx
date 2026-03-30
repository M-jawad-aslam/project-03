import React from "react";
import {
  FaArchway,
  FaPencilRuler,
  FaCity,
  FaBuilding,
  FaHardHat,
  FaDraftingCompass,
  FaProjectDiagram
} from "react-icons/fa";
import "../styles/Architecture.css";

const Architecture = () => {
  return (
    <>
      {/* ✅ Hero Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>Architectural Design Services</h1>
          <p>Where creativity meets engineering – build your dream structure with us.</p>
          <button className="hero-btn">Explore Services</button>
        </div>
      </div>

      {/* ✅ Architecture Service Section */}
      <section className="architecture-page">
        <h1 className="title">Our Architecture Solutions</h1>
        <p className="description">
          We provide modern, sustainable, and innovative architectural services 
          for residential, commercial, and industrial projects.
        </p>

        <div className="features">
          <div className="feature-box">
            <FaArchway className="icon" />
            <h3>Architectural Design</h3>
            <p>Smart and attractive building design tailored to your needs.</p>
          </div>

          <div className="feature-box">
            <FaPencilRuler className="icon" />
            <h3>2D & 3D Planning</h3>
            <p>Detailed layouts and realistic building visualizations.</p>
          </div>

          <div className="feature-box">
            <FaCity className="icon" />
            <h3>Urban Planning</h3>
            <p>Efficient planning for modern urban infrastructure.</p>
          </div>

          <div className="feature-box">
            <FaBuilding className="icon" />
            <h3>Residential Projects</h3>
            <p>Beautiful and functional home planning and design.</p>
          </div>

          <div className="feature-box">
            <FaHardHat className="icon" />
            <h3>Construction Supervision</h3>
            <p>Professional monitoring for safe and accurate execution.</p>
          </div>

          <div className="feature-box">
            <FaDraftingCompass className="icon" />
            <h3>Structural Design</h3>
            <p>Safe and durable structures with detailed engineering.</p>
          </div>

          <div className="feature-box">
            <FaProjectDiagram className="icon" />
            <h3>Project Management</h3>
            <p>Timely and budget-friendly project completion.</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Architecture;
