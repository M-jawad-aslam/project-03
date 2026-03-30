import React from "react";
import "../styles/InteriorDesign.css";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const Team = () => {
  const teamMembers = [
  { 
    name: "John Anderson", 
    role: "Lead Architect", 
    img: "https://cdn-icons-png.flaticon.com/512/219/219983.png"
  },
  { 
    name: "Sarah Taylor", 
    role: "Interior Designer", 
    img: "https://cdn-icons-png.flaticon.com/512/2922/2922561.png"
  },
  { 
    name: "Michael Lee", 
    role: "Project Manager", 
    img: "https://cdn-icons-png.flaticon.com/512/2922/2922510.png"
  },
  { 
    name: "Emily Davis", 
    role: "3D Visualizer", 
    img: "https://cdn-icons-png.flaticon.com/512/2922/2922565.png"
  },
  { 
    name: "David Wilson", 
    role: "Site Engineer", 
    img: "https://cdn-icons-png.flaticon.com/512/2922/2922506.png"
  },
  { 
    name: "Sophia Brown", 
    role: "Design Consultant", 
    img: "https://cdn-icons-png.flaticon.com/512/2922/2922558.png"
  }
];


  return (
    <>
      {/* ✅ Hero Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>Meet Our Creative Team</h1>
          <p>Talented people behind our successful design projects.</p>
        </div>
      </div>

      {/* ✅ Team Section */}
      <section className="interior-page">
        <div className="container">
          <h2 className="title">Our Professional Team</h2>
          <p className="description">
            Our team is made up of dedicated professionals committed to excellence in design and execution.
          </p>

          <div className="features">
            {teamMembers.map((member, index) => (
              <div className="feature-box" key={index}>
                <img
                  src={member.img}
                  alt={member.name}
                  style={{ width: "120px", height: "120px", borderRadius: "50%", marginBottom: "15px" }}
                />
                <h3>{member.name}</h3>
                <p>{member.role}</p>
                <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "10px" }}>
                  <FaFacebook className="icon" />
                  <FaInstagram className="icon" />
                  <FaLinkedin className="icon" />
                  <FaTwitter className="icon" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Team;
