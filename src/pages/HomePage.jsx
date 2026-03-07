import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardCard from "../components/DashboardCard";
import "../styles/dashboard.css";

function HomePage(){

  const navigate = useNavigate();

  const [total,setTotal] = useState(0);
  const [interviews,setInterviews] = useState(0);
  const [offers,setOffers] = useState(0);

  useEffect(()=>{

    const jobs = JSON.parse(localStorage.getItem("jobs")) || [];

    setTotal(jobs.length);

    const interviewCount = jobs.filter(
      job => job.status === "Interview"
    ).length;

    const offerCount = jobs.filter(
      job => job.status === "Offer"
    ).length;

    setInterviews(interviewCount);
    setOffers(offerCount);

  },[]);

  const logout = () => {

    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  const user = JSON.parse(localStorage.getItem("user"));

  return(

    <div className="dashboard">

      <div className="navbar">

        <h2>Welcome {user?.name}</h2>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>

      </div>

      <h1>Job Tracker Dashboard</h1>

      <div className="cards">

        <DashboardCard
          title="Total Applications"
          value={total}
        />

        <DashboardCard
          title="Interviews"
          value={interviews}
        />

        <DashboardCard
          title="Offers"
          value={offers}
        />

      </div>

      <div style={{marginTop:"40px"}}>

        <button
          onClick={()=>navigate("/add-job")}
        >
          Add Job Application
        </button>

        <button
          style={{marginLeft:"20px"}}
          onClick={()=>navigate("/jobs")}
        >
          View Job Applications
        </button>

      </div>

    </div>

  );

}

export default HomePage;