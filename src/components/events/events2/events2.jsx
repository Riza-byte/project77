import React from 'react';
import './events2.css';

const Events2 = () => {
  // Ma'lumotlarni massiv ko'rinishida saqlaymiz (xuddi Figmadagidek)
  const eventsData = [
    { day: "05", month: "August", time: "11:00 - 14:00", title: "Formation of the organizational structure of the company in the face of uncertainty.", type: "Online master-class" },
    { day: "24", month: "July", time: "11:00 - 12:30", title: "Building a customer service department. Best Practices.", type: "Online lecture" },
    { day: "16", month: "July", time: "10:00 - 13:00", title: "How to apply methods of speculative design in practice. Worldbuilding prototyping.", type: "Online workshop", active: true },
    { day: "10", month: "July", time: "9:00 - 14:00", title: "Find and evaluate: search and assessment tools for candidates.", type: "Online workshop" },
    { day: "27", month: "June", time: "15:00 - 19:00", title: "Connection to Microsoft Excel and Google Sheets. Data Visualization in Power BI.", type: "Online master-class" },
    { day: "15", month: "June", time: "10:00 - 12:00", title: "Marketing or growth hacking: main differences and what business needs.", type: "Online lecture" },
    { day: "02", month: "June", time: "11:00 - 13:00", title: "How to brief a client and present your design to approve it from the first show.", type: "Online lecture" },
    { day: "29", month: "May", time: "11:00 - 12:00", title: "Who is a project manager and do I want to be PM?", type: "Online lecture" },
    { day: "18", month: "May", time: "10:00 - 12:00", title: "The company's business page as an additional tool to support the announcement of vacancies.", type: "Online lecture" },
  ];

  return (
    <section className="events-list-section">
      <div className="container">
        <div className="events-items-container">
          {eventsData.map((item, index) => (
            <div key={index} className={`event-card ${item.active ? 'active-shadow' : ''}`}>
              <div className="event-date">
                <span className="day">{item.day}</span>
                <div className="month-time">
                  <span className="month">{item.month}</span>
                  <span className="time">{item.time}</span>
                </div>
              </div>
              <div className="event-info">
                <h3 className="event-title">{item.title}</h3>
                <p className="event-type">{item.type}</p>
              </div>
              <button className={`view-more-btn ${item.active ? 'btn-active' : ''}`}>
                View more
              </button>
            </div>
          ))}
        </div>

        {/* Pagination qismi */}
        <div className="events-pagination">
          <span className="page-num active">1</span>
          <span className="page-num">2</span>
          <span className="page-num">3</span>
          <span className="page-num">4</span>
          <span className="page-arrow">→</span>
        </div>
      </div>
    </section>
  );
};

export default Events2;