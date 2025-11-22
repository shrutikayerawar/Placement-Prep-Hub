import React, { useState } from "react";
import "./App.css";

const ResumeMaker = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    education: "",
    experience: "",
    skills: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = (e) => {
    e.preventDefault();
    alert("🎉 Resume Generated Successfully (Sample - backend integration pending)");
  };

  return (
    <div className="centered-page">
      <div className="center-card">
        <h2>📝 Resume Builder</h2>
        <p>Fill your details and generate a professional resume as PDF.</p>

        <form className="resume-form" onSubmit={handleGenerate}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="education"
            placeholder="Education"
            value={formData.education}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="experience"
            placeholder="Experience"
            value={formData.experience}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="skills"
            placeholder="Skills (comma separated)"
            value={formData.skills}
            onChange={handleChange}
            required
          />
          <button type="submit" className="generate-btn">
            Generate Resume
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResumeMaker;
