import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/job.css";

function JobListPage(){

  const navigate = useNavigate();

  const [jobs,setJobs] = useState([]);

  useEffect(()=>{

    const storedJobs = JSON.parse(localStorage.getItem("jobs")) || [];

    setJobs(storedJobs);

  },[]);

  const deleteJob = (id) => {

    const updatedJobs = jobs.filter(job => job.id !== id);

    localStorage.setItem("jobs", JSON.stringify(updatedJobs));

    setJobs(updatedJobs);
  };

  return(

    <div className="job-container">

      <h2>Job Applications</h2>

      <button onClick={()=>navigate("/add-job")}>Add Job</button>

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

          {jobs.map((job)=>(
            <tr key={job.id}>
              <td>{job.company}</td>
              <td>{job.role}</td>
              <td>{job.status}</td>

              <td>

                <button onClick={()=>navigate(`/edit-job/${job.id}`)}>
                  Edit
                </button>

                <button onClick={()=>deleteJob(job.id)}>
                  Delete
                </button>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>

  );

}

export default JobListPage;