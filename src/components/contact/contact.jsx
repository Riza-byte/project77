import React from 'react';
import './contact.css';

// Komponentlarni import qilamiz
import Con1 from '../../components/contact/con1/con1';
import Con2 from '../../components/contact/con2/con2';
// Blogs'dagi Subscribe bo'limini qayta ishlatamiz (agar dizaynda bo'lsa)


const Contact = () => {
  return (
    <div className="contact-page">
      {/* 1. Bog'lanish ma'lumotlari va Xarita */}
      <Con1 />
    

      {/* 2. Savollar va Aloqa formasi */}
      <Con2 />

      {/* 3. Newsletter / Subscribe bo'limi */}
      
    </div>
  );
};

export default Contact;