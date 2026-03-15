import React from 'react';
import './courses.css';
// Home ichidagi tayyor Testimonials komponentini bu yerga chaqiramiz
import Testimonials from '../testimonials/testimonials'; 

const CoursePage = () => {
  const courses = [
    // Sening 9 ta kartali ma'lumotlaring shu yerda qoladi
    { id: 1, tag: 'Marketing', title: 'The Ultimate Google Ads Training Course', price: '$100', author: 'Jerome Bell', color: '#03CEA4' },
    // ... (qolgan 8 ta karta)
  ];

  return (
    <section className="courses-page">
      <div className="container">
        {/* ... (9 ta kartani chiqaradigan Grid kodi) ... */}
      </div>

      {/* 💬 Kurslar ro'yxatidan keyin Testimonials bo'limini chiqaramiz */}
      <Testimonials />

      {/* 📧 Sahifa oxirida esa Footer'dan oldin Subscribe bo'limi kerak */}
      {/* Agar subscribe home ichida bo'lsa: import Subscribe from '../home/subscribe/subscribe'; */}
    </section>
  );
};

export default CoursePage;