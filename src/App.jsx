// src/App.jsx
import React from "react";
import Profile from "./components/Profile.jsx";           // Fixed path
import ProfessionalProf from "./components/ProfessionalProf.jsx"; // Fixed path
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Profile />
      <ProfessionalProf />
    </div>
  );
}

export default App;