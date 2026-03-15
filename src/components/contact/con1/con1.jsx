import React from 'react';
import './con1.css';
// Ikonkalar uchun (agar font-awesome yoki boshqa kutubxona bo'lsa)
// Hozircha oddiy div/img bilan joy qoldiramiz

const Con1 = () => {
  return (
    <section className="con1-section">
      <div className="con1-container">
        
        {/* ℹ️ Ma'lumotlar qismi */}
        <div className="con1-info">
          <span className="con1-subtitle">CONTACT INFO</span>
          <h2 className="con1-title">Get in touch</h2>

          <div className="info-item">
            <i className="icon-chat"></i> {/* 📧 Email */}
            <div>
              <p className="info-label">Talk to us:</p>
              <a href="mailto:hello@createx.com" className="info-link">hello@createx.com</a>
            </div>
          </div>

          <div className="info-item">
            <i className="icon-phone"></i> {/* 📞 Telefon */}
            <div>
              <p className="info-label">Call us:</p>
              <a href="tel:4055550128" className="info-link">(405) 555-0128</a>
            </div>
          </div>

          <div className="info-item">
            <i className="icon-map"></i> {/* 📍 Manzil */}
            <div>
              <p className="info-label">Address:</p>
              <address className="info-text">2464 Royal Ln. Mesa, New Jersey 45463, USA</address>
            </div>
          </div>

          {/* 🔗 Ijtimoiy tarmoqlar */}
          <div className="con1-socials">
            <p className="social-label">FOLLOW US:</p>
            <div className="social-icons">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-youtube"></i></a>
              <a href="#"><i className="fab fa-telegram-plane"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
        </div>

        {/* 🗺️ Xarita qismi */}
        <div className="con1-map">
          {/* Figma'dagi xarita rasmi yoki iframe */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3032.6105741695!2d-74.2255!3d40.1037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDA2JzEzLjMiTiA3NMKwMTMnMzEuOCJX!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
            width="100%" 
            height="400" 
            style={{ border: 0, borderRadius: '4px' }} 
            allowFullScreen="" 
            loading="lazy"
          ></iframe>
        </div>

      </div>
    </section>
  );
};

export default Con1;