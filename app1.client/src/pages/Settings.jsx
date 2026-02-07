import React from "react";

import "../styles/global.css";

function Settings() {
  return (
    <>
      <main className="app-layout settings-page">
        <h1 className="settings-title"><br />Settings</h1>

        <div className="settings-grid">
          <div className="settings-card">
            <h3>Account Settings</h3>
            <p>Update username, email, and password.</p>
          </div>

          <div className="settings-card">
            <h3>Privacy</h3>
            <p>Manage data visibility and security options.</p>
          </div>

          <div className="settings-card">
            <h3>Notifications</h3>
            <p>Control email, SMS, and push notifications.</p>
          </div>

          <div className="settings-card">
            <h3>Appearance</h3>
            <p>Theme, dark mode, and layout preferences.</p>
          </div>

          <div className="settings-card">
            <h3>Language</h3>
            <p>Select your preferred language.</p>
          </div>

          <div className="settings-card">
            <h3>Security</h3>
            <p>Two-factor authentication and login history.</p>
          </div>
        </div>
      </main>

    
    </>
  );
}

export default Settings;
