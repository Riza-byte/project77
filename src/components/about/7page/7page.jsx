import React from 'react';
import './7page.css';

const AboutPage7 = () => {
  // Hamkorlar logotiplari ro'yxati
  const partners = [
    { id: 1, name: 'InDepth Consulting', img: 'kira.png' },
    { id: 2, name: 'Higher Fit', img: 'kira1.png' },
    { id: 3, name: 'Sentinal Consulting', img: 'kira2.png' },
    { id: 4, name: 'Happy Home', img: 'kira3.png' },
    { id: 5, name: 'ForSale', img: 'kira4.png' },
    { id: 6, name: 'Sunset Realty', img: 'kira5.png' },
    { id: 7, name: 'Atlantis Health', img: 'kira6.png' },
    { id: 8, name: 'Del Mar Strategy', img: 'kira7.png' },
    { id: 9, name: 'Complete Health', img: 'kira8.png' },
    { id: 10, name: 'National', img: 'kira9.png' },
    { id: 11, name: 'Ultimate Gym', img: 'kira10.png' },
    { id: 12, name: 'United Strategy', img: 'kira11.png' }
  ];

  return (
    <section className="partners-section">
      <div className="container">
        <div className="partners-header">
          <p className="partners-subtitle">BEST JOBS FOR YOU</p>
          <h2 className="partners-title">Our students work here</h2>
        </div>

        <div className="partners-grid">
          {partners.map(partner => (
            <div key={partner.id} className="partner-logo-item">
              {/* IMG: Kompaniya logotipi (oq-qora/grayscale ko'rinishda) */}
              <img src={partner.img} alt={partner.name} className="partner-img" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutPage7;