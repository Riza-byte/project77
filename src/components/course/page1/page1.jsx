import React from 'react';
import './page1.css';

const Page1 = () => {
  const courses = [
    { id: 1, tag: 'Marketing', title: 'The Ultimate Google Ads Training Course', price: '$100', author: 'Jerome Bell', color: '#03CEA4' },
    { id: 2, tag: 'Management', title: 'Product Management Fundamentals', price: '$480', author: 'Marvin McKinney', color: '#5A87FC' },
    { id: 3, tag: 'HR & Recruiting', title: 'HR Management and Analytics', price: '$200', author: 'Leslie Alexander Li', color: '#F52F6E' },
    { id: 4, tag: 'Marketing', title: 'Brand Management & PR Communications', price: '$530', author: 'Kristin Watson', color: '#03CEA4' },
    { id: 5, tag: 'Design', title: 'Graphic Design Basic', price: '$500', author: 'Guy Hawkins', color: '#F89828' },
    { id: 6, tag: 'Management', title: 'Business Development Management', price: '$400', author: 'Dianne Russell', color: '#5A87FC' },
    { id: 7, tag: 'Development', title: 'Highload Software Architecture', price: '$600', author: 'Brooklyn Simmons', color: '#7742FF' },
    { id: 8, tag: 'HR & Recruiting', title: 'Human Resources – Selection and Recruitment', price: '$150', author: 'Kathryn Murphy', color: '#F52F6E' },
    { id: 9, tag: 'Design', title: 'User Experience. Human-centered Design', price: '$240', author: 'Cody Fisher', color: '#F89828' },
  ];

  return (
    <section className="courses-section">
      <div className="container">
        <div className="courses-header">
          <p className="subtitle">Enjoy your studying!</p>
          <h1 className="main-title">Our online courses</h1>
        </div>

        <div className="filter-row">
          <div className="filter-tabs">
            <button className="tab active">All <span>17</span></button>
            <button className="tab">Marketing <span>4</span></button>
            <button className="tab">Management <span>3</span></button>
            <button className="tab">HR & Recruiting <span>5</span></button>
            <button className="tab">Design <span>2</span></button>
            <button className="tab">Development <span>3</span></button>
          </div>
          
          <div className="search-box">
            <input type="text" placeholder="Search course..." />
            {/* ✅ JSX'da rasm ko'rsatish uchun <img> tegi qo'shildi */}
            <span className="search-icon-btn">
              <img src="/search.png" alt="search icon" />
            </span>
          </div>
        </div>

        <div className="courses-grid-container">
          {courses.map((course) => (
            <div key={course.id} className="course-card">
              <div className="card-img-box">
                <img src={`/c${course.id}.png`} alt={course.title} />
              </div>
              <div className="card-body">
                <span className="course-tag" style={{ backgroundColor: course.color }}>{course.tag}</span>
                <h3 className="course-title-text">{course.title}</h3>
                <div className="card-footer-info">
                  <span className="course-price">{course.price}</span>
                  <span className="course-author">| by {course.author}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="load-more-box">
          <button className="load-more-btn">
            {/* ✅ Convert.png uchun ham <img> tegi qo'shildi */}
            <span className="btn-icon">
              <img src="/Convert.png" alt="refresh icon" />
            </span> 
            Load more
          </button>
        </div>
      </div>
    </section>
  );
};

export default Page1;