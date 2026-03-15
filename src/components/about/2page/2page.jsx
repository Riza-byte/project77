import React from 'react';
import './2page.css';

const AboutPage2 = () => {
  return (
    <section className="about-stats-section">
      <div className="container about-stats-container">
        
        {/* Video va Illyustratsiya bo'limi */}
        <div className="stats-video-block">
          <div className="video-wrapper">
            {/* ICON: Video play tugmasi (qizil doira ichida oq uchburchak) */}
            <div className="play-button">
              <span className="play-icon">▶</span>
            </div>
            <span className="watch-text">Watch Video</span>
            
            {/* IMG: Noutbukda ishlayotgan qiz rasmi (tepadan ko'rinish) */}
            <img 
              src="/path-to-your-girl-laptop-image.png" 
              alt="Learning process" 
              className="stats-main-img" 
            />
          </div>
          {/* DECOR: Pastki chap burchakdagi sariq nuqtali dekoratsiya */}
          <div className="dots-decor"></div>
        </div>

        {/* Statistika raqamlari */}
        <div className="stats-numbers-block">
          <div className="stat-item">
            <h2 className="stat-num">1200</h2>
            <p className="stat-desc">students graduated</p>
          </div>
          
          <div className="stat-item">
            <h2 className="stat-num">84</h2>
            <p className="stat-desc">completed courses</p>
          </div>
          
          <div className="stat-item">
            <h2 className="stat-num">16</h2>
            <p className="stat-desc">qualified tutors</p>
          </div>
          
          <div className="stat-item">
            <h2 className="stat-num">5</h2>
            <p className="stat-desc">years of experience</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutPage2;