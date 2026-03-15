import React from 'react';
// About papkasi ichidagi xususiy bo'limlar
import AboutPage1 from './1page/1page';
import AboutPage2 from './2page/2page';
import AboutPage3 from './3page/3page';
import AboutPage4 from './4page/4page';
import AboutPage5 from './5page/5page';
import AboutPage6 from './6page/6page';
import AboutPage7 from './7page/7page';

// ✅ Home papkasidan LatestPosts bo'limini olib kelamiz
import LatestPosts from '../home/latestPosts/latestPosts'; 

// ✅ Course papkasidan Page2 (Events) va Page4 (Subscribe)
import EventsList from '../course/page2/page2'; 
import SubscribeSection from '../course/page4/page4'; 

const AboutPage = () => {
  return (
    <div className="about-parent-container">
      {/* 1-6 bo'limlar: Intro, Statistika, Qadriyatlar, Yo'nalishlar, Jarayon, Jamoa */}
      <AboutPage1 />
      <AboutPage2 />
      <AboutPage3 />
      <AboutPage4 />
      <AboutPage5 />
      <AboutPage6 />

      {/* 7-bo'lim: Tadbirlar ro'yxati */}
      <EventsList />

      {/* 8-bo'lim: Hamkorlar (Our students work here) */}
      <AboutPage7 />

      {/* 🆕 9-bo'lim: Eng so'nggi postlar (Blog/News) */}
      <LatestPosts />

      {/* 10-bo'lim: Obuna bo'lish */}
      <SubscribeSection />
    </div>
  );
};

export default AboutPage;