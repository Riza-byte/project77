import React from 'react';
import './3page.css';

const AboutPage3 = () => {
  const values = [
    {
      // 🏗️ Struktura belgisi
      icon: "/ic-structure.png", 
      title: "Structured Approach",
      desc: "Aenean urna dictum adipiscing nec, cras quisque. Nunc in mauris."
    },
    {
      // 💬 Chat/Feedback belgisi
      icon: "/ic-chat.png",
      title: "Professional Feedbacks",
      desc: "Culpa nostrud commodo ea consequat reprehenderit aliquip."
    },
    {
      // 🎯 Target/Efficiency belgisi
      icon: "/ic-target.png",
      title: "Efficiency",
      desc: "Viverra scelerisque consequat net. Adipisicing esse consequat."
    },
    {
      // 📅 Calendar/Schedule belgisi
      icon: "/ic-calendar.png",
      title: "Flexible Schedule",
      desc: "Aute eiusmod dolore dolore deserunt veniam ad deserunt."
    }
  ];

  return (
    <section className="core-values-section">
      <div className="container">
        <div className="values-header">
          <p className="values-subtitle">WE ALWAYS STAND FOR</p>
          <h2 className="values-title">Our core values</h2>
        </div>

        <div className="values-grid">
          {values.map((item, index) => (
            <div key={index} className="value-card-wrapper">
              <div className="value-card">
                <div className="value-icon">
                  <img src={item.icon} alt={item.title} />
                </div>
                <h3 className="value-card-title">{item.title}</h3>
                <p className="value-card-desc">{item.desc}</p>
              </div>
              
              {/* Vertikal chiziq faqat kartalar orasida chiqishi uchun */}
              {index !== values.length - 1 && <div className="vertical-divider"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutPage3;