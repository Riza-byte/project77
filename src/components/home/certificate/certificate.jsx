import React from 'react';
import './certificate.css';

const Certificate = () => {
  return (
    <section className="certificate-section section-padding">
      <div className="container certificate-container">
        {/* Chap taraf: Ma'lumotlar */}
        <div className="certificate-content">
          <span className="subtitle">Createx Certificate</span>
          <h2 className="title">Your expertise will be confirmed</h2>
          <p className="certificate-text">
            We are accredited by international professional organizations and institutes:
          </p>
          
          <div className="certificate-logos">
            <img src="/logo1.png" alt="Del Mar Strategy" />
            <img src="/logo2.png" alt="Sentinal Consulting" />
            <img src="/logo3.png" alt="National" />
          </div>
        </div>

        {/* O'ng taraf: Sertifikat rasmi */}
        <div className="certificate-image">
          <img src="/certificate.png" alt="Createx Certificate" />
        </div>
      </div>
    </section>
  );
};

export default Certificate;