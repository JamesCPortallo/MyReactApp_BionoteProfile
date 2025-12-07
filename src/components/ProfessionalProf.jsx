import React from "react";
import "./ProfessionalProf.css";

const ProfessionalProf = () => {
  return (
    <div className="professional-content">
      <header className="professional-header">
        <h1>Professional Profile</h1>
        <p className="subtitle">Web Developer</p>
        <div className="header-underline"></div>
      </header>

      <section className="section-centered">
        <h2>Experience</h2>
        <div className="experience-item">
          <h3>Web/System/App Development</h3>
          <p className="date">2023 – Present</p>
          <p>
            "Creating modern web experiences with React and Vite. Focused on performance, reusability, 
            and delightful user interfaces — because great design isn’t optional, it’s expected.”
          </p>
        </div>
      </section>

      <section className="section-centered">
        <h2>Education</h2>
        <div className="education-item">
          <h3>Bachelor of Science in Information Technology (BSIT)</h3>
          <p className="school">Cebu Technological University</p>
          <p className="date">2023 – 2027</p>
        </div>
      </section>

      <section className="section-centered">
        <h2>Featured Projects</h2>
        <ul className="projects-list">
          <li>Portfolio Website</li>
          <li>Car Rental Management System</li>
          <li>Hussle Hard</li>
          <li>UI/UX Wireframe Designs</li>
        </ul>
      </section>
    </div>
  );
};

export default ProfessionalProf;