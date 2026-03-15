import React from 'react';
import './footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-top">
          {/* 1. Logotip va Ta'rif */}
          <div className="footer-col about">
            <img src="/logo4.png" alt="Createx" className="footer-logo" />
            <p className="footer-desc">
              Createx Online School is a leader in online studying. We have lots of courses and programs from the main market experts.
            </p>
            <div className="footer-socials">
              <a href="#!">fb</a>
              <a href="#!">tw</a>
              <a href="#!">yt</a>
              <a href="#!">tg</a>
              <a href="#!">inst</a>
              <a href="#!">in</a>
            </div>
          </div>

          {/* 2. Site Map */}
          <div className="footer-col">
            <h4>SITE MAP</h4>
            <ul>
              <li><a href="#!">About Us</a></li>
              <li><a href="#!">Courses</a></li>
              <li><a href="#!">Events</a></li>
              <li><a href="#!">Blog</a></li>
              <li><a href="#!">Contacts</a></li>
            </ul>
          </div>

          {/* 3. Courses */}
          <div className="footer-col">
            <h4>COURSES</h4>
            <ul>
              <li><a href="#!">Marketing</a></li>
              <li><a href="#!">Management</a></li>
              <li><a href="#!">HR & Recruiting</a></li>
              <li><a href="#!">Design</a></li>
              <li><a href="#!">Development</a></li>
            </ul>
          </div>

          {/* 4. Contact Us */}
          <div className="footer-col">
            <h4>CONTACT US</h4>
            <ul className="contact-list">
              <li>📞 (405) 555-0128</li>
              <li>✉️ hello@createx.com</li>
            </ul>
          </div>

          {/* 5. Sign Up */}
          <div className="footer-col news">
            <h4>SIGN UP TO OUR NEWSLETTER</h4>
            <div className="footer-input-group">
              <input type="email" placeholder="Email address" />
              <button>→</button>
            </div>
            <p className="input-hint">*Subscribe to our newsletter to receive communications and early updates.</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-content">
          <p>© All rights reserved. Made with ❤️ by Createx Studio</p>
          <a href="#top" className="go-to-top">GO TO TOP</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;