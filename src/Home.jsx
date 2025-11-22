import React from "react";
import "./App.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="fade-in">🚀 Placement Prep Hub</h1>
        <p className="fade-in-delay">
          Prepare for placements with real-time resources, internship updates,
          quizzes, and resume tools — all in one place.
        </p>
        <button className="explore-btn pulse" onClick={() => navigate("/resources")}>
          Explore Now
        </button>
      </div>
    </div>
  );
};

export default Home;
