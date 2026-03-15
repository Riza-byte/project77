import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './App.css';
import './index.css'; 

import Navbar from './components/navbar/navbar';
import Home from './components/homePage/home';
import CoursePage from './components/course/parentpage'; 
import EventsPage from './components/events/events'; 
import AboutPage from './components/about/about'; 

// ✅ Blogs va Contact sahifalarini import qilamiz
import BlogsPage from './components/blogs/blogs'; 
import ContactPage from './components/contact/contact'; // Contact parent sahifasi

import Footer from './components/footer/footer'; 

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop /> 
      <div className="app-wrapper">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<CoursePage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/about" element={<AboutPage />} />
            
            {/* ✅ Blogs sahifasi */}
            <Route path="/blog" element={<BlogsPage />} />

            {/* ✅ Contact sahifasi uchun yangi yo'nalish qo'shildi */}
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer /> 
      </div>
    </Router>
  );
}

export default App;