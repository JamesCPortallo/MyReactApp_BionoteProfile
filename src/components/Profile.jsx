import React from 'react';
import './Profile.css'; 

const Profile = () => {
  return (
    <div className="profile-sidebar">
      <div className="profile-image-container">
        <img
          src="/jamesimg-inhnc.jpg" 
          alt="James Carlo"
          className="profile-image"
        />
      </div>

      <h1 className="profile-name">
        James Carlo <span role="img" aria-label="flower">🔥</span>
      </h1>
      <p className="profile-title">BSIT Student | Promising Web Developer</p>

      <div className="section">
        <h3>About</h3>
        <p>
          "Learning React isn’t just about writing faster code — it’s about thinking in components, 
          building reusable pieces, and creating user interfaces that feel alive. 
          Every challenge you solve today is preparing you to build the next generation of the web tomorrow."
        </p>
      </div>

      <div className="section">
        <h3>Skills</h3>
        <ul className="skills-list">
          <li>Web Development</li>
          <li>UI/UX Design</li>
          <li>Figma</li>
          <li>C++</li>
          <li>HTML & CSS</li>
        </ul>
      </div>

      <div className="section">
        <h3>Interests</h3>
        <ul className="interests-list">
          <li>Web Development</li>
          <li>UI/UX Designing</li>
          <li>System and Application Development</li>
          <li>Digital Design</li>
        </ul>
      </div>
    </div>
  );
};

export default Profile;