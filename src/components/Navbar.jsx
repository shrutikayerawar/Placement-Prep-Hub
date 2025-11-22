import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLogout = async () => {
    await logout();
    alert("👋 Logged out successfully!");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="logo">Placement Prep Hub</div>

      <div className={`menu-toggle ${menuOpen ? "open" : ""}`} onClick={toggleMenu}>
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/internships">Internships</Link></li>
        <li><Link to="/resources">Resources</Link></li>
        <li><Link to="/quiz">Quiz</Link></li>
        <li><Link to="/resume-maker">Resume Maker</Link></li>
        <li><Link to="/resume-score">Resume Score</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <Link to="/jobs">Jobs</Link>


        {!user ? (
          <>
            <li><Link to="/login">Login</Link></li>
            
          </>
        ) : (
          <>
            <li className="user-email">Hi, {user.email}</li>
            <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>
          </>
        )}
      </ul>
    </nav>
  );
}
