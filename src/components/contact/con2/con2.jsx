import React from 'react';
import './con2.css';

const Con2 = () => {
  return (
    <section className="con2-section">
      <div className="con2-container">
        
        {/* 🎨 Chap tomondagi illyustratsiya */}
        <div className="con2-image">
          {/* 🖼️ RASM JOYI: Bu yerga Figma'dagi ayol va savol belgilari rasmini qo'ying */}
          <img src="/path-to-contact-illustration.png" alt="Any questions illustration" />
        </div>

        {/* 📝 O'ng tomondagi Forma qismi */}
        <div className="con2-content">
          <div className="con2-header">
            <span className="con2-subtitle">ANY QUESTIONS?</span>
            <h2 className="con2-title">Drop us a line</h2>
          </div>

          <form className="con2-form">
            <div className="form-row">
              <div className="form-group">
                <label>First Name*</label>
                <input type="text" placeholder="Your first name" required />
              </div>
              <div className="form-group">
                <label>Last Name*</label>
                <input type="text" placeholder="Your last name" required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email*</label>
                <input type="email" placeholder="Your working email" required />
              </div>
              <div className="form-group">
                <label>Phone*</label>
                <input type="tel" placeholder="Your phone number" required />
              </div>
            </div>

            <div className="form-group full-width">
              <label>Message*</label>
              <textarea placeholder="Your message" rows="4" required></textarea>
            </div>

            <div className="form-footer">
              <label className="con2-checkbox-container">
                <input type="checkbox" defaultChecked />
                <span className="checkmark"></span>
                I agree to receive communications from Createx Online School
              </label>
              <button type="submit" className="con2-submit-btn">Send message</button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
};

export default Con2;