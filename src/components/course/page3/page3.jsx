import React from 'react';
import './page3.css';

const Page3 = () => {
  return (
    <section className="certificate-section">
      <div className="container cert-container">
        <div className="cert-content">
          <p className="cert-subtitle">Createx Certificate</p>
          <h2 className="cert-title">Your expertise will be confirmed</h2>
          <p className="cert-desc">We are accredited by international professional organizations and institutes:</p>
          <div className="partners-logos">
            <img src="/logo1.png" alt="Partner 1" />
            <img src="/logo2.png" alt="Partner 2" />
            <img src="/logo3.png" alt="Partner 3" />
          </div>
        </div>
        <div className="cert-image-box">
          <img src="/certificate.png" alt="Certificate" className="cert-img" />
        </div>
      </div>
    </section>
  );
};

export default Page3;