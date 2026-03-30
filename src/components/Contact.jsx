import React from "react";
import "../styles/InteriorDesign.css";



const Contact = () => {

  return (

<>
      {/* ✅ Hero Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>Contact Us</h1>
          <p>Let's Build Your Dream Space Together</p>
        </div>
      </div>

      {/* ✅ Contact Section */}
      <section className="interior-page">
        <div className="container">
          <h2 className="title">Get In Touch</h2>
          <p className="description">
            Have a question or want to start a project? Send us a message and we will get back to you shortly.
          </p>

          <div className="contact-flex">
            {/* ✅ Contact Form */}
            <form className="contact-form">
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <input type="text" placeholder="Subject" />
              <textarea placeholder="Your Message" rows="5" required></textarea>
              <button className="hero-btn" type="submit">Send Message</button>
            </form>

            {/* ✅ Contact Info */}
        <div className="contact-info">
            <h3>Contact Details</h3>
            <p><strong>Phone : </strong> +92 328 8630600</p>
            <p><strong>Email : </strong> jawadaslam425@gmail.com</p>
            <p><strong>Address : </strong> Village Kharak dirtrict Gujreanwala, Pakistan</p>
            <p><strong>Working Hours : </strong> Mon - Sat: 9:00 AM - 6:00 PM</p>

  {/* ✅ Social Links */}
              <div className="social-links">
                <a href="#" target="_blank" rel="noreferrer">🌐 Website</a>
                <a href="#" target="_blank" rel="noreferrer">📘 Facebook</a>
                <a href="#" target="_blank" rel="noreferrer">📷 Instagram</a>
                <a href="#" target="_blank" rel="noreferrer">💼 LinkedIn</a>
              </div>
        </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
