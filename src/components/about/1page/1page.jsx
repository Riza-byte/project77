import React from 'react';
import './1page.css';

const AboutPage1 = () => {
  return (
    <section className="about-intro-section">
      <div className="container about-intro-container">
        <div className="about-content">
          <p className="about-subtitle">ABOUT US</p>
          <h1 className="about-title">Createx Online School</h1>
          
          <div className="about-description">
            <p className="desc-bold">
              Createx Online School is a leader in online studying. We have lots of courses and programs from the main market experts.
            </p>
            <p className="desc-regular">
              We provide relevant approaches to online learning, internships and employment in the largest companies in the country. Our educational programs help you get a new specialty from scratch. During your studies, we will help you find a job. Check the courses and online events that we organise.
            </p>
          </div>

          <div className="about-actions">
            <button className="btn-outline">Explore events</button>
            <button className="btn-solid">Browse courses</button>
          </div>
        </div>

        <div className="about-illustration">
          {/* O'ng tomondagi rasm */}
          <img src="/about-illustration.png" alt="About Illustration" />
        </div>
      </div>
    </section>
  );
};

export default AboutPage1;