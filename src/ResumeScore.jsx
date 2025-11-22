import React, { useState } from "react";
import "./App.css";

const ResumeScore = () => {
  const [file, setFile] = useState(null);
  const [score, setScore] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleCheckScore = (e) => {
    e.preventDefault();
    if (!file) {
      alert("Please upload your resume first!");
      return;
    }
    // Simulated score generation
    setScore(Math.floor(Math.random() * 40) + 60);
  };

  return (
    <div className="centered-page">
      <div className="center-card">
        <h2>📈 Resume Score Checker</h2>
        <p>Upload your resume to get an instant score out of 100.</p>

        <form onSubmit={handleCheckScore}>
          <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} required />
          <button type="submit" className="generate-btn">Check Score</button>
        </form>

        {score !== null && (
          <div className="score-box">
            <h3>Your Resume Score:</h3>
            <p style={{ fontSize: "1.5rem", color: "#007bff", fontWeight: "bold" }}>
              {score}/100
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeScore;
