import React from "react";
import "../styles/global.css";

function Dashboard() {
  return (
    <>
      <main className="app-layout">
    <h1 className="dashboard-title">Dashboard</h1>

        <div className="dashboard-stats-grid">
          <div className="dashboard-card">
            <p className="dashboard-label">Users</p>
            <p className="dashboard-value">1,250</p>
          </div>

          <div className="dashboard-card">
            <p className="dashboard-label">Revenue</p>
            <p className="dashboard-value">$45,000</p>
          </div>

          <div className="dashboard-card">
            <p className="dashboard-label">Orders</p>
            <p className="dashboard-value">320</p>
          </div>

          <div className="dashboard-card">
            <p className="dashboard-label">Pending</p>
            <p className="dashboard-value">18</p>
          </div>
        </div>
      </main>


    </>
  );
}
export default Dashboard;