import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/job.css";

function EditJobPage(){

  const {id} = useParams();

  const navigate = useNavigate();

  const [company,setCompany] = useState("");
  const [role,setRole] = useState("");
  const [status,setStatus] = useState("");

  useEffect(()=>{

    const jobs = JSON.parse(localStorage.getItem("jobs")) || [];

    const job = jobs.find((j)=>j.id === Number(id));

    if(job){
      setCompany(job.company);
      setRole(job.role);
      setStatus(job.status);
    }

  },[id]);

  const handleUpdate = (e) => {

    e.preventDefault();

    const jobs = JSON.parse(localStorage.getItem("jobs")) || [];

    const updatedJobs = jobs.map((job)=>
      job.id === Number(id)
      ? {...job, company, role, status}
      : job
    );

    localStorage.setItem("jobs", JSON.stringify(updatedJobs));

    navigate("/jobs");
  };

  return(

    <div className="job-container">

      <h2>Edit Job</h2>

      <form onSubmit={handleUpdate}>

        <input
          value={company}
          onChange={(e)=>setCompany(e.target.value)}
        />

        <input
          value={role}
          onChange={(e)=>setRole(e.target.value)}
        />

        <select
          value={status}
          onChange={(e)=>setStatus(e.target.value)}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        <button type="submit">Update</button>

      </form>

    </div>

  );

}

export default EditJobPage;