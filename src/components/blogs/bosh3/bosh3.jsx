import React from 'react';
import './bosh3.css';

const Bosh3 = () => {
  return (
    <section className="bosh3-subscribe-section">
      <div className="bosh3-grid-container">
        
        {/* 🎨 Chap tomondagi illyustratsiya */}
        <div className="bosh3-image-column">
          {/* 🖼️ RASM JOYI: Figma'dagi o'quvchi va javon rasmini shu yerga qo'ying */}
          <img src="/path-to-your-illustration.png" alt="O'quvchi va kitoblar" />
        </div>

        {/* 📝 O'ng tomondagi ma'lumotlar ustuni */}
        <div className="bosh3-content-column">
          <div className="bosh3-text-wrapper">
            <h2 className="bosh3-main-title">
              Want to get the best articles weekly? <br />
              Subscribe to our newsletter!
            </h2>
          </div>
          
          <div className="bosh3-form-wrapper">
            {/* 📬 Input va Tugma guruhi */}
            <form className="bosh3-subscribe-form">
              <input 
                type="email" 
                placeholder="Your working email" 
                className="bosh3-form-input"
              />
              <button type="submit" className="bosh3-form-btn">
                Subscribe
              </button>
            </form>
            
            {/* ☑️ Checkbox qismi */}
            <div className="bosh3-checkbox-group">
              <label className="bosh3-custom-checkbox">
                <input type="checkbox" defaultChecked />
                <span className="bosh3-checkmark"></span>
              </label>
              <span className="bosh3-checkbox-text">
                I agree to receive communications from Createx Online School
              </span>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Bosh3;