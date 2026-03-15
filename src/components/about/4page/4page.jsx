import React from 'react';
import './4page.css';

const AboutPage4 = () => {
  const directions = [
    {
      // 💡 Lampochka va skrepkalar (riza1.png)
      img: "/riza1.png", 
      tag: "Marketing",
      tagColor: "#03CEA4",
      desc: "Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus."
    },
    {
      // 🧩 Pazllar (riza2.png)
      img: "/riza2.png", 
      tag: "Management",
      tagColor: "#5A87FF",
      desc: "Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus."
    },
    {
      // 🧱 Yog'och kubiklar (riza4.png)
      img: "/riza4.png", 
      tag: "HR & Recruting",
      tagColor: "#F89828",
      desc: "Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus."
    },
    {
      // 🎨 Dizayn portfolio (riza3.png)
      img: "/riza3.png", 
      tag: "Design",
      tagColor: "#F52F6E",
      desc: "Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus."
    },
    {
      // 💻 Kod yozilgan ekran (riza5.png)
      img: "/riza5.png", 
      tag: "Development",
      tagColor: "#7772F1",
      desc: "Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus."
    }
  ];

  return (
    <section className="directions-section">
      <div className="container">
        <div className="directions-header">
          <p className="dir-subtitle">OUR MAIN DIRECTIONS</p>
          <h2 className="dir-title">What do we teach</h2>
        </div>

        <div className="directions-grid">
          {directions.map((item, index) => (
            <div key={index} className="direction-card">
              <div className="dir-img-wrapper">
                <img src={item.img} alt={item.tag} className="dir-main-img" />
              </div>
              <div className="dir-content">
                <span className="dir-tag" style={{ backgroundColor: item.tagColor }}>
                  {item.tag}
                </span>
                <p className="dir-desc">{item.desc}</p>
                <button className="check-courses-btn">
                  Check courses <span className="arrow">→</span>
                </button>
              </div>
            </div>
          ))}

          {/* Oxirgi "Tez kunda" kartasi */}
          <div className="direction-card coming-soon">
            <p className="soon-text">New studying program coming soon...</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage4;