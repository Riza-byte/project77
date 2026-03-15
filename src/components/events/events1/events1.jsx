import React from 'react';
import './events1.css';

const Events1 = () => {
  return (
    <section className="events-header-section">
      <div className="container">
        {/* Sarlavha qismi */}
        <div className="events-title-block">
          <p className="ev-subtitle">Our events</p>
          <h1 className="ev-title">Lectures, workshops & master-classes</h1>
        </div>

        {/* Filtrlar va Qidiruv */}
        <div className="events-filter-bar">
          <div className="filter-group">
            <label>Event category</label>
            <select className="ev-select">
              <option>all themes</option>
              <option>Marketing</option>
              <option>Management</option>
              <option>Language</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Sort by</label>
            <select className="ev-select">
              <option>newest</option>
              <option>oldest</option>
            </select>
          </div>

          <div className="filter-group show-count">
            <label>Show</label>
            <div className="show-input-wrapper">
              <input type="number" defaultValue="9" className="ev-input-small" />
              <span>events per page</span>
            </div>
          </div>

          <div className="search-group">
            <input type="text" placeholder="Search event..." className="ev-search-input" />
            {/* ✅ MANA BU YERDA: search.png matni <img> tegiga almashtirildi */}
            <button className="search-icon-btn">
              <img src="/search.png" alt="search" style={{ width: '16px', height: '16px' }} />
            </button>
          </div>

          {/* View switcher (Grid/List) */}
          <div className="view-switcher">
            {/* 💡 Bu yerdagi belgilarni ham ikonka qilsang bo'ladi */}
            <button className="view-btn list-active">☰</button>
            <button className="view-btn">⊞</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events1;