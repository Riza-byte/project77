import React from 'react';
import './5page.css';

const AboutPage5 = () => {
  const steps = [
    {
      step: "STEP 1",
      title: "Watching online video lectures",
      desc: "Aliquam turpis viverra quam sit interdum blandit posuere pellentesque. Nisl, imperdiet gravida massa neque."
    },
    {
      step: "STEP 2",
      title: "Passing test",
      desc: "Facilisis pellentesque quis accumsan ultricies. Eu egestas eget feugiat lacus, amet, sollicitudin egestas laoreet etiam."
    },
    {
      step: "STEP 3",
      title: "Curator’s feedback",
      desc: "Eget amet, enim pharetra leo egestas nisi, odio imperdiet facilisis. Aliquet orci varius volutpat egestas facilisi lobortis."
    },
    {
      step: "STEP 4",
      title: "Corrections if needed",
      desc: "Non tempor pulvinar tincidunt aliquam. Placerat ultricies malesuada dui auctor."
    }
  ];

  return (
    <section className="study-process-section">
      <div className="container study-process-container">
        <div className="process-content">
          <p className="process-subtitle">STUDYING PROCESS</p>
          <h2 className="process-main-title">That’s how we do it</h2>

          <div className="steps-list">
            {steps.map((item, index) => (
              <div key={index} className="step-item">
                <div className="step-marker">
                  {/* ICON: Qizil nuqta (Timeline boshi) */}
                  <div className="dot"></div>
                  {/* Timeline vertikal chizig'i */}
                  {index !== steps.length - 1 && <div className="line"></div>}
                </div>
                <div className="step-text">
                  <span className="step-number">{item.step}</span>
                  <h3 className="step-title">{item.title}</h3>
                  <p className="step-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="process-illustration">
          {/* IMG: Diplom ushlagan qiz illyustratsiyasi */}
          <img src="/path-to-graduated-girl.png" alt="Graduated Student" />
        </div>
      </div>
    </section>
  );
};

export default AboutPage5;