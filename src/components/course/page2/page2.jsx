import React from 'react';
import './page2.css';

const Page2 = () => {
  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="testimonials-header">
          <p className="test-subtitle">TESTIMONIALS</p>
          <h2 className="test-title">What our students say</h2>
        </div>

        {/* Tugmalar karta tashqarisida bo'lishi uchun carousel-container */}
        <div className="carousel-container">
          <button className="nav-btn prev-btn">
            <span>←</span>
          </button>

          <div className="testimonial-card">
            <span className="quote-mark">“</span>
            <p className="quote-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo, amet lectus quam
              viverra mus lobortis fermentum amet, eu. Pulvinar eu sed purus facilisi. Vitae id turpis
              tempus ornare turpis quis non. Congue tortor in euismod vulputate etiam eros.
              Pulvinar neque pharetra arcu diam maecenas diam integer in.
            </p>
            <div className="student-info">
              <img src="/author.png" alt="Eleanor Pena" className="avatar" />
              <div className="student-meta">
                <h4 className="student-name">Eleanor Pena</h4>
                <p className="student-pos">Position, Course</p>
              </div>
            </div>
          </div>

          <button className="nav-btn next-btn">
            <span>→</span>
          </button>
        </div>

        <div className="carousel-pagination">
          <span className="dot active"></span>
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>
      </div>
    </section>
  );
};

export default Page2;