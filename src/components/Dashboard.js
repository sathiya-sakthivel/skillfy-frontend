// src/pages/Dashboard.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import "./Dashboard.css";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalJobs: 0,
    activeJobs: 0,
    applicants: 0,
    hires: 0
  });

  const [chartData, setChartData] = useState([]);

  // Get logged-in user from localStorage
  const employer = JSON.parse(localStorage.getItem("user"));
  const employerId = employer?.id;

  useEffect(() => {
    if (!employerId) return;

    // Fetch dashboard stats
    axios
      .get(`http://localhost:5000/api/dashboard/${employerId}`)
      .then((res) => setStats(res.data))
      .catch((err) => console.error("Stats fetch error:", err));

    // Fetch monthly jobs data
    axios
      .get(`http://localhost:5000/api/dashboard/${employerId}/monthly`)
      .then((res) => setChartData(res.data))
      .catch((err) => console.error("Chart data fetch error:", err));
  }, [employerId]);

  return (
    <div className="dashboard-container">
      <h2>Welcome, {employer?.name || "Employer"} Dashboard</h2>

      {/* Stats cards */}
      <div className="stats-cards">
        <div className="card">
          <h3>{stats.totalJobs}</h3>
          <p>Total Jobs Posted</p>
        </div>
        <div className="card">
          <h3>{stats.activeJobs}</h3>
          <p>Active Jobs</p>
        </div>
        <div className="card">
          <h3>{stats.applicants}</h3>
          <p>Total Applicants</p>
        </div>
        <div className="card">
          <h3>{stats.hires}</h3>
          <p>Hires</p>
        </div>
      </div>

      {/* Chart */}
      <div className="chart" style={{ width: "100%", height: 400, marginTop: 30 }}>
        <h3>Jobs Posted per Month</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <Line type="monotone" dataKey="count" stroke="#007bff" strokeWidth={2} />
            <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
