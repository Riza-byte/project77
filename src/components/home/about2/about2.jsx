import React from 'react';
import './about2.css';

const About2 = () => {
  return (
    <section className="about-section">
      <div className="container about-container">
        {/* Chap taraf: Rasm */}
        <div className="about-image">
          <img src="/image.png" alt="Why Createx" />
        </div>

        {/* O'ng taraf: Matnli kontent */}
        <div className="about-content">
          <span className="subtitle">Who we are</span>
          <h2 className="title">Why Createx?</h2>
          
          <ul className="about-list">
            <li>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</li>
            <li>Velit officia consequat duis enim velit mollit.</li>
            <li>Exercitation veniam consequat sunt nostrud amet.</li>
            <li>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</li>
            <li>Velit officia consequat duis enim velit mollit.</li>
            <li>Exercitation veniam consequat sunt nostrud amet.</li>
          </ul>

          <button className="btn-gradient">More about us</button>
        </div>
      </div>
    </section>
  );
};

export default About2;