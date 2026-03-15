import React from 'react';
import './home.css';

// Bo'limlarni import qilish
import Hero from '../home/hero/hero'; 
import About2 from '../home/about2/about2'; 
import Courses from '../home/courses/courses';
import Benefits from '../home/benefits/benefits';
import Lectures from '../home/lecture2/lecture2'; 
import Certificate from '../home/certificate/certificate'; 
import Team from '../home/team/team';

// 🔄 TO'G'RILANGAN IMPORT: 
// "../" bitta papka (home) tepaga chiqadi, keyin "testimonials"ga kiradi
import Testimonials from '../home/testimonials/testimonials';

import LatestPosts from '../home/latestPosts/latestPosts'; 
import Subscribe from '../home/subscribe/subscribe'; // Yangi qo'shilgan obuna bo'limi

function Home() {
  return (
    <div className="home-content">
      {/* 1. Hero: "Enjoy studying" */}
      <Hero />

      {/* 2. Why Createx: Matn va rasm */}
      <About2 />

      {/* 3. Kurslar: Featured Courses */}
      <Courses />

      {/* 4. Benefits: "That’s how we do it" */}
      <Benefits />

      {/* 5. Events: Lectures & Workshops */}
      <Lectures />

      {/* 6. Certificate: "Your expertise will be confirmed" */}
      <Certificate />

      {/* 7. Team: "Meet our team" */}
      <Team />

      {/* 8. Testimonials: "What our students say" */}
      <Testimonials />

      {/* 9. Latest Posts: "Our blog" */}
      <LatestPosts />

      {/* 10. Subscribe: "Subscribe to announcements" */}
      <Subscribe />
    </div>
  );
}

export default Home;