import React from 'react';
import Events1 from './events1/events1';
import Events2 from './events2/events2';

// ✅ Course ichidagi page4 (Subscribe) bo'limini import qilamiz
// Manzil: bitta papka orqaga (events'dan chiqish), keyin course/page4 ga kirish
import Page4 from '../course/page4/page4'; 

const EventsPage = () => {
  return (
    <div className="events-parent-page">
      {/* 1. Sarlavha va filtrlar */}
      <Events1 />
      
      {/* 2. Tadbirlar ro'yxati */}
      <Events2 />
      
      {/* 3. Tayyor Subscribe bo'limi (qayta ishlatish) */}
      {/* Figma dizaynida bu bo'lim aynan bir xil */}
      <Page4 />
    </div>
  );
};

export default EventsPage;