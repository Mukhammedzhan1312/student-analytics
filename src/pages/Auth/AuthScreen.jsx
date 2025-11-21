// src/pages/Auth/AuthScreen.jsx
import { useState } from 'react';
import { ArrowLeft, Mail, Lock, User } from 'lucide-react';
import './AuthScreen.css';

const AuthScreen = ({ onAuth, onBack }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (!isLogin && !fullName) {
      setError('Please enter your full name');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    // Успешная авторизация — передаём email вверх
    onAuth(email);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Back Button */}
        <button onClick={onBack} className="back-button">
          <ArrowLeft className="icon" />
          Back
        </button>

        {/* Logo + Title */}
        <div className="auth-header">
          <div className="logo-circle">
            <User className="logo-icon" />
          </div>
          <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="subtitle">
            {isLogin
              ? 'Log in to access your analytics dashboard'
              : 'Sign up to get started with student insights'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="auth-form">

          {/* Full Name (only for signup) */}
          {!isLogin && (
            <div className="input-group">
              <label>Full Name</label>
              <div className="input-wrapper">
                <User className="input-icon" />
                <input
                  type="text"
                  placeholder="John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Email */}
          <div className="input-group">
            <label>Email Address</label>
            <div className="input-wrapper">
              <Mail className="input-icon" />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Password */}
          <div className="input-group">
            <label>Password</label>
            <div className="input-wrapper">
              <Lock className="input-icon" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Error Message */}
          {error && <div className="error-message">{error}</div>}

          {/* Submit Button */}
          <button type="submit" className="submit-button">
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        {/* Toggle Login / Signup */}
        <div className="toggle-text">
          <button onClick={() => setIsLogin(!isLogin)} className="toggle-link">
            {isLogin
              ? "Don't have an account? Sign up"
              : 'Already have an account? Sign in'}
          </button>
        </div>

        {/* Demo Info */}
        {isLogin && (
          <div className="demo-info">
            <strong>Demo Access:</strong> Use any email + password (min 6 chars)
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthScreen;