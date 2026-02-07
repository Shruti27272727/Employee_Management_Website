import React from "react";

import "../styles/global.css";

const UTILITIES_ENUM = Object.freeze({
  NOTIFICATIONS: "NOTIFICATIONS",
  REPORTS: "REPORTS",
  STATUS: "STATUS",
  SUPPORT: "SUPPORT",
  ABOUT: "ABOUT",
});

function renderUtilityCard(type) {
  switch (type) {
    case UTILITIES_ENUM.NOTIFICATIONS:
      return {
        title: "Notifications",
        description: "Control email and system notifications.",
      };
    case UTILITIES_ENUM.REPORTS:
      return {
        title: "Reports",
        description: "Generate and download usage reports.",
      };
    case UTILITIES_ENUM.STATUS:
      return {
        title: "System Status",
        description: "Check server and application health.",
      };
    case UTILITIES_ENUM.SUPPORT:
      return {
        title: "Help & Support",
        description: "Get help and contact support.",
      };
    case UTILITIES_ENUM.ABOUT:
      return {
        title: "About",
        description: "Application version and details.",
      };
    default:
      return null;
  }
}

function Utilities() {
  const utilityTypes = Object.values(UTILITIES_ENUM);

  return (
    <div className="utilities-page">
 
<main className="app-layout utilities-page">
      <h1 className="utilities-title">Utilities</h1>

      <div className="utilities-grid">
        {utilityTypes.map((type, index) => {
          const data = renderUtilityCard(type);

          return (
            <div key={index} className="utilities-card">
              <h3 className="utilities-card-title">{data.title}</h3>
              <p className="utilities-card-text">{data.description}</p>
            </div>
          );
        })}
      </div>
</main>
  
    </div>
  );
}

export default Utilities;
