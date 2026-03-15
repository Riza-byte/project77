import React from 'react';
import './team.css';

const Team = () => {
  const teamData = [
    { id: 1, name: 'Dianne Russell', position: 'Founder and CEO', img: '/t1.png' },
    { id: 2, name: 'Jerome Bell', position: 'Founder and Program Director', img: '/t2.png' },
    { id: 3, name: 'Kristin Watson', position: 'Marketer, Curator of Marketing Course', img: '/t3.png' },
    { id: 4, name: 'Marvin McKinney', position: 'PM, Curator of Management Course', img: '/t4.png' },
  ];

  return (
    <section className="team-section section-padding">
      <div className="container">
        {/* Sarlavha va Navigatsiya tugmalari */}
        <div className="section-header">
          <div className="header-text">
            <span className="subtitle">Best tutors are all here</span>
            <h2 className="title">Meet our team</h2>
          </div>
          <div className="team-slider-btns">
            <button className="arrow-btn left">←</button>
            <button className="arrow-btn right active">→</button>
          </div>
        </div>

        {/* 4 talik Grid */}
        <div className="team-grid">
          {teamData.map(member => (
            <div key={member.id} className="team-card">
              <div className="team-img-container">
                <img src={member.img} alt={member.name} className="member-img" />
                
                {/* Hover bo'lganda pastdan chiqadigan ijtimoiy tarmoqlar */}
                <div className="team-hover-overlay">
                  <div className="social-icons">
                    <a href="#!" className="social-link">f</a>
                    <a href="#!" className="social-link">in</a>
                    <a href="#!" className="social-link">t</a>
                  </div>
                </div>
              </div>
              <div className="team-info">
                <h4 className="member-name">{member.name}</h4>
                <p className="member-position">{member.position}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;