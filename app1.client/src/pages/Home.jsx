import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/global.css";

function Home() {

  return (
    
    <div className="home-page1" style={{height: "100vh",              /* full screen height */
  width: "100vw",              /* full screen width */
  display: "flex",
  alignItems: "center",   /* vertical center */
  justifyContent: "center",   /* horizontal center */
  fontSize: "32px",
  fontWeight: "bold"}}>
  WELCOME!
    </div>
  );
}
export default Home;
