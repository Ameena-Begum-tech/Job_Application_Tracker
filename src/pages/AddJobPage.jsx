import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCompanyInfo } from "../services/githubApi";

function AddJobPage(){

  const navigate = useNavigate();

  const [company,setCompany] = useState("");
  const [role,setRole] = useState("");
  const [status,setStatus] = useState("Applied");
  const [companyData,setCompanyData] = useState(null);
  const [loading,setLoading] = useState(false);

  const fetchCompany = async () => {

    if(!company){
      alert("Enter company name first");
      return;
    }

    setLoading(true);

    const data = await getCompanyInfo(company);

    setLoading(false);

    if(data){
      setCompanyData(data);
    }else{
      alert("Company not found");
    }

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const newJob = {
      id: Date.now(),
      company,
      role,
      status
    };

    const jobs = JSON.parse(localStorage.getItem("jobs")) || [];

    jobs.push(newJob);

    localStorage.setItem("jobs", JSON.stringify(jobs));

    navigate("/jobs");
  };

  return(

    <div className="job-container">

      <h2>Add Job Application</h2>

      <input
        type="text"
        placeholder="Company Name"
        value={company}
        onChange={(e)=>setCompany(e.target.value)}
      />

      <button onClick={fetchCompany}>
        Get Company Info
      </button>

      {loading && <p>Loading company info...</p>}

      {companyData && (

        <div style={{marginTop:"20px"}}>

          <img
            src={companyData.avatar_url}
            width="80"
            alt="company logo"
          />

          <p><strong>{companyData.login}</strong></p>

          <p>Followers: {companyData.followers}</p>

          <a
            href={companyData.html_url}
            target="_blank"
            rel="noreferrer"
          >
            View GitHub Profile
          </a>

        </div>

      )}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Job Role"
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

        <button type="submit">
          Add Job
        </button>

      </form>

    </div>

  );

}

export default AddJobPage;