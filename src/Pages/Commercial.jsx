import React from "react";
import "../styles/InteriorDesign.css";
import { Link } from "react-router-dom"; // ✅ Add this import

import {
  FaBuilding,
  FaDraftingCompass,
  FaChair,
  FaStore,
  FaWarehouse,
  FaPaintRoller,
  FaLaptopHouse,
  FaBriefcase,
  FaLightbulb,
  FaTools
} from "react-icons/fa";

const Commercial = () => {
  const services = [
    { title: "Corporate Office Design", text: "Professional modern office layouts.", icon: <FaBriefcase /> },
    { title: "Retail Store Interiors", text: "Premium store design to attract customers.", icon: <FaStore /> },
    { title: "Restaurant & Café Design", text: "Classy and cozy interior themes.", icon: <FaChair /> },
    { title: "Commercial Architecture", text: "Advanced design planning & structure layout.", icon: <FaDraftingCompass /> },
    { title: "Showroom Design", text: "Elegant product display & layout design.", icon: <FaWarehouse /> },
    { title: "Lighting & Ceiling Design", text: "Luxury LED panels & commercial lighting.", icon: <FaLightbulb /> },
    { title: "Workspace Renovation", text: "Revamp office interiors for better workflow.", icon: <FaTools /> },
    { title: "3D Visualization", text: "Preview your commercial project in 3D.", icon: <FaLaptopHouse /> },
    { title: "Wall & Glass Partitioning", text: "Functional and stylish space dividers.", icon: <FaPaintRoller /> },
    { title: "Custom Furniture", text: "Elegant furniture for office and retail use.", icon: <FaBuilding /> }
  ];

  return (
    <>
      {/* ✅ Hero Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>Commercial Portfolio</h1>
          <p>Professional and modern commercial spaces designed for productivity and style.</p>
          <Link to="/Project">
              <button className="hero-btn">Explore Project</button>
          </Link>
        </div>
      </div>

      {/* ✅ Commercial Portfolio Section */}
      <section className="interior-page">
        <div className="container">
          <h2 className="title">Our Commercial Projects</h2>
          <p className="description">
            We design commercial spaces that boost productivity, enhance brand presence, and create memorable customer experiences.
          </p>

          <div className="features">
            {services.map((item, index) => (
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

export default Commercial;
