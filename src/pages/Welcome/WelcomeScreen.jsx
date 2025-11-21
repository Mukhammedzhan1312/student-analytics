// src/pages/Welcome/WelcomeScreen.jsx
import { BarChart3, FileSpreadsheet, Brain, TrendingUp } from 'lucide-react';
import './WelcomeScreen.css';

const WelcomeScreen = ({ onGetStarted }) => {
  return (
    <div className="welcome-screen">
      <div className="welcome-container">
        {/* Logo + Headline */}
        <div className="hero-section">
          <div className="logo-badge">
            <BarChart3 className="logo-icon" />
          </div>
          <h1 className="hero-title">
            Student Performance Analytics
          </h1>
          <p className="hero-subtitle">
            Automated Excel analysis with AI insights, visualizations, and professional reports
          </p>
        </div>

        {/* Feature Cards */}
        <div className="features-grid">
          <div className="feature-card">
            <FileSpreadsheet className="feature-icon blue" />
            <h3>Upload Excel</h3>
            <p>Simply drag & drop your student grade files for instant analysis</p>
          </div>

          <div className="feature-card">
            <Brain className="feature-icon purple" />
            <h3>AI Analysis</h3>
            <p>Get automatic insights and detect at-risk students early</p>
          </div>

          <div className="feature-card">
            <TrendingUp className="feature-icon green" />
            <h3>Visualizations</h3>
            <p>Beautiful charts and graphs for clear performance understanding</p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="cta-section">
          <h2>Start Analyzing Today</h2>
          <p>Sign up or log in to unlock full analytics and reporting features</p>
          <button onClick={onGetStarted} className="cta-button">
            Get Started — It's Free
          </button>
        </div>

        {/* Feature Tags */}
        <div className="features-tags">
          <p>Everything you need:</p>
          <div className="tags-list">
            <span>Performance Metrics</span>
            <span>Grade Distribution</span>
            <span>Report History</span>
            <span>Export PDF/PPTX/Excel</span>
            <span>AI Recommendations</span>
            <span>Trend Analysis</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;