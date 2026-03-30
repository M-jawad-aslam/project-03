import React from "react";
import "../styles/InteriorDesign.css";
import { Link } from "react-router-dom"; // ✅ Add this import
import {
  FaHome,
  FaBuilding,
  FaCouch,
  FaTree,
  FaBath,
  FaBed,
  FaDraftingCompass,
  FaTools,
  FaPaintRoller,
  FaDoorOpen
} from "react-icons/fa";

const Residential = () => {
  const projects = [
    { title: "Modern Villa Design", text: "Contemporary luxury villa with open layout.", icon: <FaHome /> },
    { title: "Smart Apartment", text: "Space-optimized city apartment interior.", icon: <FaBuilding /> },
    { title: "Luxury Living Room", text: "Premium modular sofas & lighting setup.", icon: <FaCouch /> },
    { title: "Garden Patio Setup", text: "Elegant outdoor sitting lounge design.", icon: <FaTree /> },
    { title: "Luxury Bathroom", text: "Marble finish with elegant lighting.", icon: <FaBath /> },
    { title: "Master Bedroom Design", text: "Modern wardrobe & textured wall design.", icon: <FaBed /> },
    { title: "Custom Floor Plan", text: "Detailed planning & layout execution.", icon: <FaDraftingCompass /> },
    { title: "Home Renovation", text: "Complete makeover with luxury finish.", icon: <FaTools /> },
    { title: "Wall Texture Work", text: "3D panels and wall paint textures.", icon: <FaPaintRoller /> },
    { title: "Interior Woodwork", text: "Wooden ceilings, doors & wall panels.", icon: <FaDoorOpen /> }
  ];

  return (
    <>
      {/* ✅ Hero Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>Residential Portfolio</h1>
          <p>Beautiful & functional homes crafted with passion and creativity.</p>
           <Link to="/Project">
            <button className="hero-btn">Get Our Project</button>
          </Link>
        </div>
      </div>

      {/* ✅ Portfolio Section */}
      <section className="interior-page">
        <div className="container">
          <h2 className="title">Residential Design Projects</h2>
          <p className="description">
            Our residential work includes luxury villas, modern apartments, and stunning living spaces designed with detail and perfection.
          </p>

          <div className="features">
            {projects.map((item, index) => (
              <div className="feature-box" key={index}>
                <div className="icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Residential;
