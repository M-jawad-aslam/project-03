import React from "react";

import {
  FaHome,
  FaBuilding,
  FaHotel,
  FaTree,
  FaCouch,
  FaCity,
  FaWarehouse,
} from "react-icons/fa";
import "../styles/Portflio.css";

const Portfolio = () => {
  return (
    <>
      {/* ✅ Hero Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>Our Project Portfolio</h1>
          <p>
            Discover our finest architectural and interior design works — a blend
            of creativity, functionality, and timeless beauty.
          </p>
          <button className="hero-btn">View All Projects</button>
        </div>
      </div>

      {/* ✅ Portfolio Section */}
      <section className="architecture-page">
        <h1 className="title">Featured Projects</h1>
        <p className="description">
          Each project is a reflection of our commitment to design excellence,
          sustainability, and innovation. Explore our diverse portfolio below.
        </p>

        <div className="features">
          <div className="feature-box">
            <FaHome className="icon" />
            <h3>Modern Residence</h3>
            <p>
              A luxury residential home designed with minimalist aesthetics and
              sustainable materials.
            </p>
          </div>

          <div className="feature-box">
            <FaBuilding className="icon" />
            <h3>Corporate Office Tower</h3>
            <p>
              Innovative and energy-efficient office architecture redefining
              workplace design.
            </p>
          </div>

          <div className="feature-box">
            <FaHotel className="icon" />
            <h3>Luxury Hotel Design</h3>
            <p>
              A five-star hospitality project combining elegance with guest
              comfort.
            </p>
          </div>

          <div className="feature-box">
            <FaTree className="icon" />
            <h3>Eco Retreat</h3>
            <p>
              A nature-inspired sanctuary featuring green materials and open-air
              layouts.
            </p>
          </div>

          <div className="feature-box">
            <FaCouch className="icon" />
            <h3>Interior Revamp</h3>
            <p>
              A complete interior redesign bringing warmth, texture, and luxury
              to every detail.
            </p>
          </div>

          <div className="feature-box">
            <FaCity className="icon" />
            <h3>Urban Complex</h3>
            <p>
              A large-scale urban development blending residential, retail, and
              green zones.
            </p>
          </div>

          <div className="feature-box">
            <FaWarehouse className="icon" />
            <h3>Industrial Design</h3>
            <p>
              Functional yet stylish warehouse design with optimized space and
              efficiency.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Portfolio;
