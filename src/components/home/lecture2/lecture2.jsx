import React from 'react';
import './lecture2.css';

const Lecture = () => {
  const lectureData = [
    {
      id: 1,
      day: '05',
      month: 'August',
      time: '11:00 – 14:00',
      title: 'Formation of the system of corporate education',
      btnText: 'View more'
    },
    {
      id: 2,
      day: '24',
      month: 'July',
      time: '10:00 – 12:00',
      title: 'Strategic planning and our digital future',
      btnText: 'View more'
    },
    {
      id: 3,
      day: '16',
      month: 'July',
      time: '15:00 – 19:00',
      title: 'What is DMG and why do we need it?',
      btnText: 'View more'
    }
  ];

  return (
    <section className="lecture-section section-padding">
      <div className="container">
        <div className="text-center">
          <span className="subtitle">Our events</span>
          <h2 className="title">Lectures & Workshops</h2>
        </div>

        <div className="lecture-list">
          {lectureData.map((item) => (
            <div key={item.id} className="lecture-item">
              <div className="lecture-date">
                <span className="date-day">{item.day}</span>
                <div className="date-month">
                  <span>{item.month}</span>
                  <span>{item.time}</span>
                </div>
              </div>
              <div className="lecture-info">
                <h4>{item.title}</h4>
                <p>On-line lecture</p>
              </div>
              <button className="btn-outline-red">{item.btnText}</button>
            </div>
          ))}
        </div>

        <div className="lecture-footer text-center">
          <p>Do you want more?</p>
          <button className="btn-gradient">Explore all events</button>
        </div>
      </div>
    </section>
  );
};

export default Lecture;