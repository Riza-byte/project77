import React from 'react';
import './sign_up.css';

const SignUp = ({ isOpen, onClose, onSwitchToSignIn }) => {
  if (!isOpen) return null;

  return (
    <div className="signin-overlay" onClick={onClose}>
      <div className="signin-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>&times;</button>
        
        <div className="signin-content">
          <h2 className="signin-title">Sign up</h2>
          <p className="signin-subtitle">Registration takes less than a minute but gives you full control over your studying.</p>

          <form className="signin-form">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Your full name" required />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Your working email" required />
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="password-input">
                <input type="password" placeholder="••••••••••••" required />
                <span className="eye-icon"></span>
              </div>
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <div className="password-input">
                <input type="password" placeholder="••••••••••••" required />
                <span className="eye-icon"></span>
              </div>
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" />
                Remember me
              </label>
            </div>

            <button type="submit" className="signin-submit-btn">Sign up</button>
            
            <p className="signup-link">
              Already have an account? <a href="#" onClick={onSwitchToSignIn}>Sign in</a>
            </p>
          </form>

          <div className="social-signin">
            <p className="social-label">Or sign in with</p>
            <div className="social-icons">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-google"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;