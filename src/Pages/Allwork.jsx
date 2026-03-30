import React from "react";
import "../styles/Architecture.css"; 
import { Link } from "react-router-dom"; // ✅ Add this import
// ✅ Reuse same clean yellow theme
import { FaHome, FaBuilding, FaPaintBrush, FaCouch, FaTools, FaDraftingCompass } from "react-icons/fa";

const AllWork = () => {
  const works = [
    {
      icon: <FaHome />,
      title: "Modern Villa Design",
      description: "Luxury residential villa featuring elegant interiors and open spaces.",
    },
    {
      icon: <FaBuilding />,
      title: "Corporate Office",
      description: "Professional workspace design combining style and productivity.",
    },
    {
      icon: <FaPaintBrush />,
      title: "Creative Studio",
      description: "Art-inspired studio crafted for creativity and inspiration.",
    },
    {
      icon: <FaCouch />,
      title: "Interior Makeover",
      description: "Custom-designed furniture and color palettes for stylish living.",
    },
    {
      icon: <FaTools />,
      title: "Renovation Project",
      description: "Complete space transformation from concept to completion.",
    },
    {
      icon: <FaDraftingCompass />,
      title: "Architecture Blueprint",
      description: "Innovative architectural planning for both form and function.",
    },
  ];

  return (
    <>
      {/* ✅ Hero Section */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>All Our Works</h1>
          <p>
            Explore every project we’ve brought to life — from homes to offices, and everything in between.
          </p>
          <Link to="/Project">
            <button className="hero-btn">Start Your Project</button>
          </Link>

        </div>
      </div>

      {/* ✅ Work Grid Section */}
      <section className="architecture-page">
        <h2 className="title">Showcasing Our Expertise</h2>
        <p className="description">
          A complete gallery of our creative and architectural achievements.
        </p>

        <div className="features">
          {works.map((work, index) => (
            <div className="feature-box" key={index}>
              <div className="icon">{work.icon}</div>
              <h3>{work.title}</h3>
              <p>{work.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
export default AllWork;
