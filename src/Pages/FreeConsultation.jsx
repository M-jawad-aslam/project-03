import React from "react";
import "../styles/FreeConsultation.css";


const FreeConsultation = () => {
  return (
    <div className="consult-page">
      {/* ✅ Hero Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <h1>Book Your Free Consultation</h1>
          <p>
            Let's discuss your project ideas, goals, and design vision with our
            expert team — completely free of charge!
          </p>
        </div>
      </section>

      {/* ✅ Consultation Form */}
      <section className="consult-form-section">
        <h2 className="title">Get Started Today</h2>
        <p className="description">
          Fill in your details below and one of our design specialists will reach out to you soon.
        </p>

        <form className="consult-form">
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="Your name" required />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="you@example.com" required />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" placeholder="Your phone number" />
          </div>
          <div className="form-group">
            <label>Project Type</label>
            <select required>
              <option value="">Select a type</option>
              <option>Residential</option>
              <option>Commercial</option>
              <option>Renovation</option>
              <option>Consulting</option>
            </select>
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              rows="4"
              placeholder="Tell us more about your project..."
            ></textarea>
          </div>

          <button type="submit" className="hero-btn">
            Submit Request
          </button>
        </form>
      </section>
    </div>
  );
};

export default FreeConsultation;
