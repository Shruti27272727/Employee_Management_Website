import React, { useState } from "react";
import { useNavigate, useLocation  } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../styles/global.css";


function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();
const location = useLocation();
const isActive = (path) => location.pathname === path;
  return (

    <div className={`sidebar ${isOpen ? "open" : "closed"}`}>
      <div
        className="sidebar-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        <i
          className={`bi ${
            isOpen ? "bi-arrow-left" : "bi-arrow-right"
          }`}
          style={{ fontSize: "26px", fontWeight: "bold" }}
        ></i>
      </div>

      <div className="sidebar-menu">
            <div
          className={`sidebar-item ${isActive("/home") ? "active" : ""}`}
          onClick={() => navigate("/home")}
        >
          <i className="bi bi-house-door sidebar-icon"></i>
          {isOpen && "Home"}
        </div>
        <div
          className={`sidebar-item ${isActive("/dashboard") ? "active" : ""}`}
          onClick={() => navigate("/dashboard")}
        >
          <i className="bi bi-speedometer2 sidebar-icon"></i>
          {isOpen && "Dashboard"}
        </div>
  {/* 🔹 Department Section */}
        <div
          className={`sidebar-item ${isActive("/department") ? "active" : ""}`}
          onClick={() => navigate("/department")}
        >
          <i className="bi bi-diagram-3 sidebar-icon"></i>
          {isOpen && "Department"}
        </div>
        <div
          className={`sidebar-item ${isActive("/users") ? "active" : ""}`}
          onClick={() => navigate("/users")}
        >
          <i className="bi bi-people sidebar-icon"></i>
          {isOpen && <span>Users</span>}
        </div>

        <div
          className={`sidebar-item ${isActive("/utilities") ? "active" : ""}`}
          onClick={() => navigate("/utilities")}
        >
          <i className="bi bi-tools sidebar-icon"></i>
          {isOpen && "Utilities"}
        </div>

        <div
          className={`sidebar-item ${isActive("/settings") ? "active" : ""}`}
          onClick={() => navigate("/settings")}
        >
          <i className="bi bi-gear sidebar-icon"></i>
          {isOpen && "Settings"}
        </div>

       
      </div>
    </div>
  );
}

export default Sidebar;