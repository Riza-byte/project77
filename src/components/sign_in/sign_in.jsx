import React from 'react';
import './sign_in.css';

const SignIn = ({ isOpen, onClose, onSwitchToSignUp }) => {
  // 🚪 Agar modal yopiq bo'lsa, hech narsa render qilmaydi
  if (!isOpen) return null;

  return (
    <div className="signin-overlay" onClick={onClose}>
      <div className="signin-modal" onClick={(e) => e.stopPropagation()}>
        
        {/* ❌ Yopish tugmasi */}
        <button className="close-btn" onClick={onClose}>&times;</button>
        
        <div className="signin-content">
          <h2 className="signin-title">Sign in</h2>
          <p className="signin-subtitle">
            Sign in to your account using email and password provided during registration.
          </p>

          <form className="signin-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Your working email" required />
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="password-wrap">
                <input type="password" placeholder="••••••••••••" required />
                {/* 👁️ Figma dizaynidagi ko'zcha ikonasi */}
                <span className="password-toggle-icon">
                  <i className="far fa-eye"></i>
                </span>
              </div>
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span className="checkbox-custom"></span>
                Keep me signed in
              </label>
              <a href="#!" className="forgot-password">Forgot password?</a>
            </div>

            <button type="submit" className="signin-submit-btn">Sign in</button>
            
            <p className="signup-link">
              Don't have an account? 
              {/* 🔄 Bosilganda Sign Up modalini ochadi */}
              <button 
                type="button" 
                className="switch-modal-btn" 
                onClick={onSwitchToSignUp}
              >
                Sign up
              </button>
            </p>
          </form>

          {/* 🌐 Ijtimoiy tarmoqlar orqali kirish */}
          <div className="social-signin">
            <p className="social-label">Or sign in with</p>
            <div className="social-icons">
              <a href="#!" className="social-icon-link"><i className="fab fa-facebook-f"></i></a>
              <a href="#!" className="social-icon-link"><i className="fab fa-google"></i></a>
              <a href="#!" className="social-icon-link"><i className="fab fa-twitter"></i></a>
              <a href="#!" className="social-icon-link"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;