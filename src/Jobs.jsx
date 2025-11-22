import React, { useState, useEffect } from "react";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [query, setQuery] = useState("developer");
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(20); // Show 20 initially

  // Fetch jobs
  const fetchJobs = async (searchQuery) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://remotive.com/api/remote-jobs?search=${encodeURIComponent(
          searchQuery
        )}`
      );
      const data = await response.json();
      setJobs(data.jobs || []);
    } catch (error) {
      console.error("❌ Error fetching jobs:", error);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs(query);
  }, []);

  // Filtering logic
  const filteredJobs = jobs.filter((job) => {
    const matchesType =
      filter === "all" ||
      (filter === "full_time" && job.job_type === "full_time") ||
      (filter === "part_time" && job.job_type === "part_time");

    const matchesLocation =
      locationFilter === "all" ||
      job.candidate_required_location
        .toLowerCase()
        .includes(locationFilter.toLowerCase());

    return matchesType && matchesLocation;
  });

  // Load more function
  const loadMoreJobs = () => {
    setVisibleCount((prev) => prev + 20);
  };

  return (
    <div
      style={{
        backgroundColor: "#f5f8ff",
        padding: "40px 0 80px 0",
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1
          style={{
            fontSize: "2.5rem",
            color: "#007bff",
            marginBottom: "10px",
            fontWeight: "bold",
          }}
        >
          💼 Real-Time Job Portal
        </h1>
        <p style={{ color: "#555", fontSize: "1.1rem" }}>
          Explore and filter live job openings from around the world.
        </p>

        {/* Search Bar */}
        <div style={{ marginTop: "25px" }}>
          <input
            type="text"
            placeholder="Search jobs (e.g., React developer)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              padding: "12px",
              width: "320px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              marginRight: "10px",
              fontSize: "1rem",
            }}
          />
          <button
            onClick={() => {
              fetchJobs(query);
              setVisibleCount(20);
            }}
            style={{
              padding: "12px 20px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "1rem",
            }}
          >
            Search
          </button>
        </div>

        {/* Filters */}
        <div
          style={{
            marginTop: "20px",
            display: "flex",
            justifyContent: "center",
            gap: "15px",
            flexWrap: "wrap",
          }}
        >
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          >
            <option value="all">All Types</option>
            <option value="full_time">Full-Time</option>
            <option value="part_time">Part-Time</option>
          </select>

          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          >
            <option value="all">All Locations</option>
            <option value="india">India</option>
            <option value="usa">USA</option>
            <option value="uk">UK</option>
            <option value="canada">Canada</option>
          </select>
        </div>
      </div>

      {/* Job Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(330px, 1fr))",
          gap: "25px",
          width: "90%",
          margin: "0 auto",
        }}
      >
        {loading ? (
          <p style={{ textAlign: "center", gridColumn: "1 / -1" }}>
            Loading jobs...
          </p>
        ) : filteredJobs.length > 0 ? (
          filteredJobs.slice(0, visibleCount).map((job, index) => (
            <div
              key={index}
              style={{
                background: "white",
                borderRadius: "10px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
                padding: "25px",
                textAlign: "left",
                transition: "transform 0.3s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-5px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              <h3
                style={{
                  color: "#007bff",
                  marginBottom: "10px",
                  fontSize: "1.2rem",
                  fontWeight: "600",
                }}
              >
                {job.title}
              </h3>
              <p style={{ margin: "5px 0" }}>
                <strong>🏢 Company:</strong> {job.company_name}
              </p>
              <p style={{ margin: "5px 0" }}>
                <strong>📍 Location:</strong> {job.candidate_required_location}
              </p>
              <p style={{ margin: "5px 0" }}>
                <strong>🕒 Type:</strong> {job.job_type}
              </p>
              <p style={{ margin: "5px 0" }}>
                <strong>📅 Published:</strong>{" "}
                {new Date(job.publication_date).toLocaleDateString()}
              </p>
              <a
                href={job.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  marginTop: "12px",
                  padding: "10px 16px",
                  background: "#007bff",
                  color: "white",
                  textDecoration: "none",
                  borderRadius: "6px",
                  fontWeight: "500",
                }}
              >
                Apply Now →
              </a>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", gridColumn: "1 / -1" }}>
            No jobs found for “{query}”
          </p>
        )}
      </div>

      {/* Load More Button */}
      {!loading && filteredJobs.length > visibleCount && (
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <button
            onClick={loadMoreJobs}
            style={{
              padding: "12px 25px",
              background: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontSize: "1rem",
              cursor: "pointer",
            }}
          >
            Load More Jobs ↓
          </button>
        </div>
      )}
    </div>
  );
}
