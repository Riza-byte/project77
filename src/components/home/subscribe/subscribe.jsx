import React from 'react';
import './subscribe.css';

const Subscribe = () => {
  return (
    <section className="subscribe-section">
      {/* Chap va o'ng tarafdagi bezak rasmlari Figma-da bor */}
      <div className="subscribe-illustration left">
        <img src="/sub-left.png" alt="illustration" />
      </div>
      
      <div className="container subscribe-container">
        <div className="subscribe-content">
          <span className="subtitle">Don’t miss anything</span>
          <h2 className="subscribe-title">Subscribe to the Createx School announcements</h2>
          
          <form className="subscribe-form" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your working email" 
              className="subscribe-input" 
              required 
            />
            <button type="submit" className="btn-gradient subscribe-btn">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="subscribe-illustration right">
        <img src="/sub-right.png" alt="illustration" />
      </div>
    </section>
  );
};

export default Subscribe;