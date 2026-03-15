import React from 'react';
import './benefits.css';

const Benefits = () => {
  return (
    <div className="benefits-home section-padding">
      <div className="container">
        <div className="text-center">
          <span className="subtitle">Our benefits</span>
          <h2 className="title">That’s how we do it</h2>
        </div>
        <div className="benefits__tabs">
          <button className="tab-btn active">Experienced Tutors</button>
          <button className="tab-btn">Feedback & Support</button>
          <button className="tab-btn">24/7 Online Library</button>
          <button className="tab-btn">Community</button>
        </div>
        <div className="benefits__content">
          <div className="benefits__text">
            <h3>Only practicing tutors</h3>
            <p>Urna nisi, arcu cras nunc. Aenean quam est lobortis mi non fames dictum suspendisse.</p>
          </div>
          <div className="benefits__image">
            <img src="/benefits.png" alt="Benefits" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Benefits;    