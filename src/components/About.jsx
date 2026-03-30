import React from "react";
import "../styles/InteriorDesign.css"; // Using same styles for uniform design

const About = () => {
  return (
    <>
      {/* ✅ Hero Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>About Us</h1>
          <p>Transforming spaces into luxurious and functional environments</p>
        </div>
      </div>

      {/* ✅ About Section */}
      <section className="interior-page">
        <div className="container">
          <h2 className="title">Who We Are</h2>
          <p className="description">
            We are a professional interior design and architecture team dedicated to
            delivering high-end design solutions for residential, commercial, and corporate
            spaces. With a passion for creativity and detail, we create elegant designs that
            combine aesthetics and functionality.
          </p>

          {/* ✅ Split Content */}
          <div className="about-flex">
            <div className="about-text">
              <h3>Our Mission</h3>
              <p>
                To deliver innovative, practical, and stylish design solutions that enhance
                the way people live and work. We believe in quality, creativity, and
                commitment.
              </p>

              <h3>Our Vision</h3>
              <p>
                To be a globally recognized design studio known for innovation, excellence,
                and customer satisfaction.
              </p>
            </div>

            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1505691938895-1758d7feb511"
                alt="Interior Design"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Why Choose Us Section */}
      <section className="interior-page">
        <div className="container">
          <h2 className="title">Why Choose Us?</h2>
          <div className="features">
            <div className="feature-box">
              <h3>Professional Team</h3>
              <p>Experienced designers and architects working with dedication.</p>
            </div>
            <div className="feature-box">
              <h3>Custom Designs</h3>
              <p>We create tailored solutions based on your needs and lifestyle.</p>
            </div>
            <div className="feature-box">
              <h3>Quality Materials</h3>
              <p>We use premium finishes and durable materials.</p>
            </div>
            <div className="feature-box">
              <h3>On-Time Delivery</h3>
              <p>We complete projects within the promised timeline.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
