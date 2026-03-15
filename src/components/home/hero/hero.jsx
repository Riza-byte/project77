import React from 'react';
import './hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-wrapper">
          {/* Chap taraf: Matnlar */}
          <div className="hero-content">
            <div className="play-showreel">
              <button className="play-btn">▶</button>
              <span>Play showreel</span>
            </div>
            <h1 className="hero-title">
              Enjoy studying with Createx Online Courses
            </h1>
            <div className="hero-btns">
              <button className="btn-outline-red">About us</button>
              <button className="btn-gradient">Explore courses</button>
            </div>
          </div>

          {/* O'ng taraf: Rasm */}
          <div className="hero-image">
            <img src="/illustration.png" alt="Hero Illustration" />
          </div>
        </div>

        {/* Pastki statistika qismi */}
        <div className="hero-stats">
          <div className="stat-item">
            <strong>1200</strong> <span>Students graduated</span>
          </div>
          <div className="stat-dot"></div>
          <div className="stat-item">
            <strong>84</strong> <span>Completed courses</span>
          </div>
          <div className="stat-dot"></div>
          <div className="stat-item">
            <strong>16</strong> <span>Qualified tutors</span>
          </div>
          <div className="stat-dot"></div>
          <div className="stat-item">
            <strong>5</strong> <span>Years of experience</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;