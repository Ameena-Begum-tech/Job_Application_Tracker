import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/job.css";

function AddJobPage(){

  const navigate = useNavigate();

  const [company,setCompany] = useState("");
  const [role,setRole] = useState("");
  const [status,setStatus] = useState("Applied");

  const handleSubmit = (e) => {

    e.preventDefault();

    const newJob = {
      id: Date.now(),
      company,
      role,
      status
    };

    const existingJobs = JSON.parse(localStorage.getItem("jobs")) || [];

    existingJobs.push(newJob);

    localStorage.setItem("jobs", JSON.stringify(existingJobs));

    alert("Job Added");

    navigate("/jobs");
  };

  return(

    <div className="job-container">

      <h2>Add Job Application</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Company Name"
          required
          onChange={(e)=>setCompany(e.target.value)}
        />

        <input
          type="text"
          placeholder="Job Role"
          required
          onChange={(e)=>setRole(e.target.value)}
        />

        <select onChange={(e)=>setStatus(e.target.value)}>
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        <button type="submit">Add Job</button>

      </form>

    </div>
  );

}

export default AddJobPage;