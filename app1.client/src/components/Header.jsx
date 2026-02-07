import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import "../styles/global.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function Header() {
  const [showDetails, setShowDetails] = useState(false);
  const { user, logout, confirm } = useContext(AppContext);
    const handleLogout = () => {
        setShowDetails(false);
    confirm({
      title: "Logout Confirmation",
      description: "Are you sure you want to logout?",
      onConfirm: logout, // ✅ runs only when YES is clicked
    });
  };

  return (
    <header className="app-header">
      <h1 className="header-title">My Website</h1>

      <div className="header-actions">
       <button
  className="profile-button"
  onClick={() => setShowDetails(!showDetails)}
  disabled={!user}
>
  <i className="bi bi-person "></i>
  
</button>

          <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
        {showDetails && user && (
          <div className="profile-dropdown">
<p>
  <strong>Name:</strong> {user.FirstName} {user.LastName}
</p>

    <p>
      <strong>Email:</strong> {user.email}
    </p>

    <p>
      <strong>Department:</strong>{" "}
      {user.departmentDisplay}
    </p></div>
   )}
      </div>
    </header>
  );
}

export default Header;
