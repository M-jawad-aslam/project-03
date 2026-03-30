import React from "react";
import "../styles/InteriorDesign.css";
import { Link } from "react-router-dom"; // ✅ Add this import
import {
  FaCouch,
  FaRulerCombined,
  FaPaintBrush,
  FaLightbulb,
  FaTools,
  FaDraftingCompass,
  FaLayerGroup,
  FaHome,
  FaVectorSquare,
  FaHammer
} from "react-icons/fa";

const InteriorDesign = () => {
  const features = [
    { title: "Space Planning", text: "Optimize space layout for better flow and comfort.", icon: <FaRulerCombined /> },
    { title: "3D Visualization", text: "See your design before it's built.", icon: <FaDraftingCompass /> },
    { title: "Custom Furniture", text: "Unique furniture tailored to your space.", icon: <FaCouch /> },
    { title: "Lighting Design", text: "Smart lighting to set the mood and ambiance.", icon: <FaLightbulb /> },
    { title: "Color Consultation", text: "Pick the perfect color combinations.", icon: <FaPaintBrush /> },
    { title: "Home Renovation", text: "Upgrade your living space with style.", icon: <FaTools /> },
    { title: "Material Selection", text: "Premium materials within your budget.", icon: <FaLayerGroup /> },
    { title: "Modular Kitchen", text: "Modern and functional kitchen designs.", icon: <FaHome /> },
    { title: "Wall Design", text: "Textures, panels & custom wall art.", icon: <FaVectorSquare /> },
    { title: "Turnkey Projects", text: "We handle everything from start to finish.", icon: <FaHammer /> },
  ];

  return (
    <>
      {/* ✅ Hero Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>Elegant & Modern Interior Design</h1>
          <p>
            Transform your home or office into a stylish and functional space with our professional design solutions.
          </p>

          {/* ✅ Correct navigation button */}
          <Link to="/free-consultation">
            <button className="hero-btn">Get Free Consultation</button>
          </Link>
        </div>
      </div>

      {/* ✅ Services Section */}
      <section className="interior-page">
        <div className="container">
          <h2 className="title">Our Interior Design Services</h2>
          <p className="description">
            Discover a wide range of interior design services tailored to your lifestyle and taste.
          </p>

          <div className="features">
            {features.map((item, index) => (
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

export default InteriorDesign;
