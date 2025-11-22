import React, { useState } from "react";
import "./App.css";

const Quiz = () => {
  const [category, setCategory] = useState("");
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  const questions = {
    dsa: [
      { q: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"], answer: "O(log n)" },
      { q: "Which data structure uses FIFO?", options: ["Stack", "Queue", "Graph", "Tree"], answer: "Queue" },
    ],
    aptitude: [
      { q: "If 5x = 20, what is x?", options: ["2", "3", "4", "5"], answer: "4" },
      { q: "What is 12% of 200?", options: ["12", "24", "36", "48"], answer: "24" },
    ],
    core: [
      { q: "Which of these is not an OOP concept?", options: ["Abstraction", "Encapsulation", "Compilation", "Inheritance"], answer: "Compilation" },
      { q: "CPU stands for?", options: ["Central Processing Unit", "Control Panel Unit", "Compute Power Unit", "Central Panel Utility"], answer: "Central Processing Unit" },
    ],
    hr: [
      { q: "Why should we hire you?", options: ["Because I am best", "I fit the role and bring value", "For learning", "Just hire me"], answer: "I fit the role and bring value" },
      { q: "What are your strengths?", options: ["Hardworking", "Lazy", "Unmotivated", "Disorganized"], answer: "Hardworking" },
    ],
  };

  const handleNext = () => {
    if (selected === questions[category][current].answer) setScore(score + 1);
    setSelected(null);
    if (current + 1 < questions[category].length) {
      setCurrent(current + 1);
    } else {
      setStarted(false);
    }
  };

  return (
    <div className="centered-page">
      <div className="center-card">
        {!started ? (
          <>
            <h2>💡 100 Aptitude & Interview Questions</h2>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">Select Category</option>
              <option value="dsa">DSA</option>
              <option value="aptitude">Aptitude</option>
              <option value="core">Core Subjects</option>
              <option value="hr">HR Interview</option>
            </select>
            <br />
            <button
              className="generate-btn"
              disabled={!category}
              onClick={() => {
                setStarted(true);
                setCurrent(0);
                setScore(0);
              }}
            >
              Start Quiz
            </button>
          </>
        ) : (
          <>
            <h3>{questions[category][current].q}</h3>
            {questions[category][current].options.map((opt, i) => (
              <button
                key={i}
                className={`option-btn ${selected === opt ? "selected" : ""}`}
                onClick={() => setSelected(opt)}
              >
                {opt}
              </button>
            ))}
            <button className="next-btn" onClick={handleNext} disabled={!selected}>
              {current + 1 === questions[category].length ? "Finish" : "Next"}
            </button>
          </>
        )}

        {!started && score > 0 && (
          <p style={{ marginTop: "15px", fontWeight: "bold", color: "#007bff" }}>
            ✅ Your Score: {score}/{questions[category]?.length}
          </p>
        )}
      </div>
    </div>
  );
};

export default Quiz;
