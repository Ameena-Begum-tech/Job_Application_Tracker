import React from "react";
import { useNavigate } from "react-router-dom";
import DashboardCard from "../components/DashboardCard";
import "../styles/dashboard.css";

function HomePage() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  return (
    <div className="dashboard">
      <div className="navbar">
        <h2>Job Tracker Dashboard</h2>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="cards">
        <DashboardCard title="Total Applications" value="0" />
        <DashboardCard title="Interviews" value="0" />
        <DashboardCard title="Offers" value="0" />
      </div>

      <div style={{ marginTop: "40px" }}>
        <button onClick={() => navigate("/add-job")}>
          Add Job Application
        </button>

        <button
          style={{ marginLeft: "20px" }}
          onClick={() => navigate("/jobs")}
        >
          View Job Applications
        </button>
      </div>
    </div>
  );
}

export default HomePage;
