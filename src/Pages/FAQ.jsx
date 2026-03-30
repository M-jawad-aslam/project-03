import React from "react";
import "../styles/InteriorDesign.css";

const FAQ = () => {
  const faqs = [
    {
      question: "What services do you offer?",
      answer: "We offer Interior Design, Architecture Planning, Construction, Renovation, and Consulting services."
    },
    {
      question: "Do you provide 3D designs before starting a project?",
      answer: "Yes, we provide 3D visualizations and layout plans so you can see the final design beforehand."
    },
    {
      question: "Do you handle turnkey projects?",
      answer: "Absolutely! We manage everything from design to execution to project delivery."
    },
    {
      question: "How can I book a consultation?",
      answer: "You can fill our Contact Form or click on 'Get Free Consultation' button to schedule a meeting."
    },
    {
      question: "Do you take commercial projects?",
      answer: "Yes, we work on both residential and commercial projects like offices, restaurants, and showrooms."
    },
    {
      question: "What is your average project timeline?",
      answer: "Project timelines vary depending on size. Small projects take 2-4 weeks and large projects 1-6 months."
    }
  ];

  return (
    <>
      {/* ✅ Hero Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>Frequently Asked Questions</h1>
          <p>Your questions answered about our services and process</p>
        </div>
      </div>

      {/* ✅ FAQ Section */}
      <section className="interior-page">
        <div className="container">
          <h2 className="title">FAQ</h2>
          <p className="description">
            Find answers to the most common questions asked by our clients.
          </p>

          <div className="features">
            {faqs.map((faq, index) => (
              <div className="feature-box" key={index}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQ;
