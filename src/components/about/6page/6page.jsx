import React from 'react';
import './6page.css';

const AboutPage6 = () => {
  const teamMembers = [
    { img: "/im1.png", name: "Dianne Russell", role: "Founder and CEO" },
    { img: "/im2.png", name: "Jerome Bell", role: "Founder and Program Director" },
    { img: "/im3.png", name: "Kristin Watson", role: "Marketer, Curator of Marketing Course" },
    { img: "/im4.png", name: "Marvin McKinney", role: "PM, Curator of Management Course" },
    { img: "/im5.png", name: "Leslie Alexander Li", role: "Curator of HR & Recruiting Course" },
    { img: "/im6.png", name: "Kathryn Murphy", role: "Analyst and Marketing specialist" },
    { img: "/im7.png", name: "Brooklyn Simmons", role: "Curator of Development Course" },
    { img: "/im8.png", name: "Cody Fisher", role: "UX Designer, Curator of Design Course" }
  ];

  return (
    <section className="about-team-section">
      <div className="container">
        <div className="about-team-header">
          <p className="about-team-subtitle">BEST TUTORS ARE ALL HERE</p>
          <h2 className="about-team-title">Meet our team</h2>
        </div>

        <div className="about-team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="about-team-card">
              <div className="about-member-img-wrapper">
                {/* IMG: Jamoa a'zosi rasmi (Sariq fonli) */}
                <img src={member.img} alt={member.name} className="about-member-img" />
                
                {/* 🖱 HOVER: Mishka borganda pastki o'ng burchakda chiqadigan ijtimoiy tarmoqlar */}
                <div className="about-social-overlay">
                  {/* ICON: Facebook logosi */}
                  <a href="#" className="about-social-icon"><i className="fab fa-facebook-f"></i></a>
                  {/* ICON: Instagram logosi */}
                  <a href="#" className="about-social-icon"><i className="fab fa-instagram"></i></a>
                  {/* ICON: LinkedIn logosi */}
                  <a href="#" className="about-social-icon"><i className="fab fa-linkedin-in"></i></a>
                </div>
              </div>
              
              <div className="about-member-info">
                <h4 className="about-member-name">{member.name}</h4>
                <p className="about-member-role">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutPage6;