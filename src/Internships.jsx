import React, { useState } from "react";
import "./App.css";

const Internships = () => {
  const [selectedInternship, setSelectedInternship] = useState(null);

  const internships = [
    {
      title: "Software Development Intern",
      description:
        "Work on building real-world web applications using React and Node.js.",
      location: "Remote",
      duration: "3 months",
    },
    {
      title: "Data Science Intern",
      description:
        "Work with data, build visualizations, and explore ML algorithms.",
      location: "Bangalore",
      duration: "6 months",
    },
    {
      title: "UI/UX Design Intern",
      description:
        "Design clean, modern, and user-friendly interfaces for digital products.",
      location: "Remote",
      duration: "2 months",
    },
    {
      title: "Marketing Intern",
      description:
        "Assist in social media marketing, branding, and promotional campaigns.",
      location: "Delhi",
      duration: "3 months",
    },
    {
      title: "AI Research Intern",
      description:
        "Explore AI/ML technologies, data processing, and model experimentation.",
      location: "Hybrid",
      duration: "4 months",
    },
  ];

  const handleApply = (internship) => {
    setSelectedInternship(internship);
  };

  const closeModal = () => {
    setSelectedInternship(null);
  };

  return (
    <div className="internships-container">
      <h1 className="page-title">Internship Opportunities</h1>
      <p className="page-subtitle">
        Discover exciting internships and gain hands-on experience.
      </p>

      <div className="internship-grid">
        {internships.map((intern, index) => (
          <div key={index} className="internship-card">
            <h3>{intern.title}</h3>
            <p>{intern.description}</p>
            <div className="internship-info">
              <span>📍 {intern.location}</span>
              <span>⏱️ {intern.duration}</span>
            </div>
            <button
              className="apply-btn"
              onClick={() => handleApply(intern)}
            >
              Apply Now
            </button>
          </div>
        ))}
      </div>

      {selectedInternship && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Apply for {selectedInternship.title}</h2>
            <form className="apply-form">
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email Address" required />
              <textarea
                placeholder="Why should we select you?"
                rows="4"
                required
              ></textarea>
              <button type="submit" className="submit-btn">
                Submit Application
              </button>
            </form>
            <button className="close-btn" onClick={closeModal}>
              ✖
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Internships;
