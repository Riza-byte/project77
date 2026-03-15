import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './navbar.css';
import SignIn from '../sign_in/sign_in';
import SignUp from '../sign_up/sign_up'; // SignUp-ni import qilamiz

const Navbar = () => {
  // 1. Ikkala modal uchun alohida holat (state)
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);

  // 2. Modallar orasida almashish funksiyalari
  const openSignIn = () => {
    setIsSignUpOpen(false);
    setIsSignInOpen(true);
  };

  const openSignUp = () => {
    setIsSignInOpen(false);
    setIsSignUpOpen(true);
  };

  return (
    <>
      <nav className="navbar">
        <div className="container navbar__wrapper">
          
          <div className="navbar__logo">
            <Link to="/">
              <img src="/logo.png" alt="CreateX Logo" className="logo-img" />
            </Link>
          </div>

          <ul className="navbar__menu">
            <li><Link to ="/about" className="menu-link">About Us</Link></li>
            <li><Link to="/courses" className="menu-link">Courses</Link></li>
            <li><Link to="/events" className="menu-link">Events</Link></li>
            <li><Link to="/blog" className="menu-link">Blog</Link></li>
            <li><Link to="/contact" className="menu-link">Contacts</Link></li>
          </ul>

          <div className="navbar__actions">
            <button className="btn-consult">Get consultation</button>
            
            {/* 3. Bosilganda Sign In modalini ochadi */}
            <div className="navbar__login" onClick={() => setIsSignInOpen(true)} style={{ cursor: 'pointer' }}>
              <img src="/1sticon.png" alt="User Icon" className="user-icon-img" />
              <span className="login-text">Log in / Register</span>
            </div>
          </div>
        </div>
      </nav>

      {/* 4. Sign In Modali */}
      <SignIn 
        isOpen={isSignInOpen} 
        onClose={() => setIsSignInOpen(false)} 
        onSwitchToSignUp={openSignUp} // Sign Up-ga o'tish havolasi uchun
      />

      {/* 5. Sign Up Modali */}
      <SignUp 
        isOpen={isSignUpOpen} 
        onClose={() => setIsSignUpOpen(false)} 
        onSwitchToSignIn={openSignIn} // Sign In-ga o'tish havolasi uchun
      />
    </>
  );
};

export default Navbar;
