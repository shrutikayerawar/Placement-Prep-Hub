import React from "react";
import "./App.css";

const Resources = () => {
  const resources = [
    {
      category: "Aptitude Preparation",
      description:
        "Sharpen your problem-solving and quantitative reasoning skills with curated aptitude materials.",
      links: [
        { name: "IndiaBix Aptitude", url: "https://www.indiabix.com/aptitude/questions-and-answers/" },
        { name: "GeeksforGeeks Quantitative Aptitude", url: "https://www.geeksforgeeks.org/aptitude-questions-and-answers/" },
        { name: "FreshersWorld Aptitude", url: "https://www.freshersworld.com/online-test/aptitude-test-questions-and-answers" },
      ],
    },
    {
      category: "Data Structures & Algorithms (DSA)",
      description:
        "Master key DSA topics asked in top interviews through guides, problems, and tutorials.",
      links: [
        { name: "LeetCode Practice", url: "https://leetcode.com/problemset/all/" },
        { name: "GeeksforGeeks DSA Sheet", url: "https://www.geeksforgeeks.org/dsa-sheet-by-love-babbar/" },
        { name: "Striver’s SDE Sheet", url: "https://takeuforward.org/interviews/strivers-sde-sheet-top-coding-interview-problems/" },
      ],
    },
    {
      category: "Interview Preparation",
      description:
        "Get ready for behavioral and technical rounds with real interview questions and answers.",
      links: [
        { name: "InterviewBit Questions", url: "https://www.interviewbit.com/practice/" },
        { name: "Pramp Mock Interviews", url: "https://www.pramp.com/" },
        { name: "Glassdoor Company Questions", url: "https://www.glassdoor.co.in/Interview/index.htm" },
      ],
    },
    {
      category: "Core Subjects (CS Fundamentals)",
      description:
        "Revise core Computer Science subjects commonly asked in interviews.",
      links: [
        { name: "Operating System Notes", url: "https://www.geeksforgeeks.org/operating-systems/" },
        { name: "DBMS Concepts", url: "https://www.geeksforgeeks.org/dbms/" },
        { name: "Computer Networks", url: "https://www.geeksforgeeks.org/computer-network-tutorials/" },
        { name: "OOPs Concepts", url: "https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/" },
      ],
    },
  ];

  return (
    <div className="resources-container">
      <h1 className="page-title">📚 Preparation Resources</h1>
      <p className="page-subtitle">
        Explore handpicked materials to strengthen your aptitude, technical, and interview skills.
      </p>

      <div className="resources-grid">
        {resources.map((section, index) => (
          <div key={index} className="resource-card">
            <h2>{section.category}</h2>
            <p>{section.description}</p>
            <ul>
              {section.links.map((link, i) => (
                <li key={i}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    🔗 {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Resources;
