import React from "react";
import "../styles/Architecture.css"; 
import { Link } from "react-router-dom"; // ✅ Add this import
// ✅ Reuse your existing yellow-themed layout styles
import { FaHome, FaBuilding, FaCouch, FaPaintBrush, FaTools, FaLightbulb } from "react-icons/fa";
const Project = () => {
  const projects = [
    {
      icon: <FaHome />,
      title: "Residential Villa",
      description: "A modern luxury home combining minimalism with elegance and comfort.",
    },
    {
      icon: <FaBuilding />,
      title: "Corporate Office",
      description: "Sleek, functional office design that enhances productivity and aesthetics.",
    },
    {
      icon: <FaCouch />,
      title: "Interior Makeover",
      description: "Stylish interior renovation featuring custom furniture and decor.",
    },
    {
      icon: <FaPaintBrush />,
      title: "Art Studio Design",
      description: "Creative workspace tailored for artists with perfect lighting and mood.",
    },
    {
      icon: <FaTools />,
      title: "Renovation Project",
      description: "Comprehensive renovation bringing classic spaces to modern life.",
    },
    {
      icon: <FaLightbulb />,
      title: "Smart Apartment",
      description: "Intelligent space design integrating technology and energy efficiency.",
    },
  ];

  return (
    <>
      {/* ✅ Hero Section */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>Our Projects</h1>
          <p>
            Explore our latest architectural and interior design projects, crafted with innovation,
            precision, and style.
          </p>
           <Link to="/Allwork">
            <button className="hero-btn">View All Works</button>
          </Link>
        </div>
      </div>

      {/* ✅ Project Cards Section */}
      <section className="architecture-page">
        <h2 className="title">Featured Projects</h2>
        <p className="description">
          A selection of our top projects across residential, commercial, and creative spaces.
        </p>

        <div className="features">
          {projects.map((project, index) => (
            <div className="feature-box" key={index}>
              <div className="icon">{project.icon}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
export default Project;
