import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./Home";
import Internships from "./Internships";
import Resources from "./Resources";
import Quiz from "./Quiz";
import ResumeMaker from "./ResumeMaker";
import ResumeScore from "./ResumeScore";
import Contact from "./Contact";
import Login from "./components/Login";
import Jobs from "./Jobs";


import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/resume-maker" element={<ResumeMaker />} />
        <Route path="/resume-score" element={<ResumeScore />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/jobs" element={<Jobs />} />

        
      </Routes>
    </Router>
  );
}

export default App;
