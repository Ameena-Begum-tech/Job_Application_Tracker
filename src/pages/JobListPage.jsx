import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/job.css";

function JobListPage() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("jobs")) || [];

    setJobs(storedJobs);
  }, []);

  const deleteJob = (id) => {
    const updatedJobs = jobs.filter((job) => job.id !== id);

    localStorage.setItem("jobs", JSON.stringify(updatedJobs));

    setJobs(updatedJobs);
  };

  const filteredJobs = jobs.filter((job) => {
    const matchSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase());

    const matchStatus = statusFilter === "All" || job.status === statusFilter;

    return matchSearch && matchStatus;
  });

  return (
    <div className="job-container">
      <h2>Job Applications</h2>

      <button onClick={() => navigate("/add-job")}>Add Job</button>

      {/* SEARCH + FILTER */}

      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search company or role..."
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="status-filter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredJobs.length === 0 ? (
            <tr>
              <td colSpan="4">No jobs found</td>
            </tr>
          ) : (
            filteredJobs.map((job) => (
              <tr key={job.id}>
                <td>{job.company}</td>
                <td>{job.role}</td>
                <td>{job.status}</td>

                <td>
                  <button onClick={() => navigate(`/edit-job/${job.id}`)}>
                    Edit
                  </button>

                  <button onClick={() => deleteJob(job.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default JobListPage;
