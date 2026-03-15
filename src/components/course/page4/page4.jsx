import React from 'react';
import './page4.css';

const Page4 = () => {
  return (
    <section className="subscribe-section">
      {/* Chap tomondagi rasm */}
      <div className="decor-left">
        <img src="/sub-left.png" alt="Decoration Left" />
      </div>

      <div className="container subscribe-container">
        <div className="subscribe-content">
          <p className="sub-subtitle">Don’t miss anything</p>
          <h2 className="sub-title">Subscribe to the Createx School announcements</h2>
          
          <form className="subscribe-form" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your working email" 
              className="sub-input"
              required 
            />
            <button type="submit" className="sub-btn">Subscribe</button>
          </form>
        </div>
      </div>

      {/* O'ng tomondagi rasm */}
      <div className="decor-right">
        <img src="/sub-right.png" alt="Decoration Right" />
      </div>
    </section>
  );
};

export default Page4;