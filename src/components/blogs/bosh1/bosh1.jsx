import React from 'react';
import './bosh1.css';

const Bosh1 = () => {
  // Kategoriyalar ro'yxati dizayn bo'yicha
  const categories = [
    { name: "All", icon: "far fa-copy" },
    { name: "Articles", icon: "far fa-file-alt" },
    { name: "Videos", icon: "far fa-play-circle" },
    { name: "Podcasts", icon: "fas fa-microphone" }
  ];

  return (
    <section className="blogs-bosh1-section">
      <div className="container">
        <div className="blogs-intro-text">
          <p className="blogs-subtitle">OUR BLOG</p>
          <h1 className="blogs-title">Createx School Journal</h1>
        </div>

        <div className="blogs-filter-container">
          {/* 🖱 Kategoriya tugmalari */}
          <div className="blogs-tabs">
            {categories.map((item, index) => (
              <button 
                key={index} 
                className={`blogs-tab-btn ${item.name === "All" ? "active" : ""}`}
              >
                <i className={item.icon}></i>
                <span>{item.name}</span>
              </button>
            ))}
          </div>

          <div className="blogs-search-controls">
            {/* 🔽 Blog category select */}
            <div className="blogs-select-group">
              <label>Blog category</label>
              <select className="blogs-dropdown">
                <option>all themes</option>
              </select>
            </div>

            {/* 🔍 Search input */}
            <div className="blogs-search-group">
              <input type="text" placeholder="Search blog..." className="blogs-search-input" />
              <i className="fas fa-search"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bosh1;