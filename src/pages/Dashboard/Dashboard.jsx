// src/pages/Dashboard/Dashboard.jsx
import { useState } from 'react';
import {
  LogOut,
  BarChart3,
  FileText,
  Settings,
  Upload,
  Users,
  TrendingUp,
} from 'lucide-react';

import MainDashboard from '../MainDashboard/MainDashboard';
import Analytics from '../Analytics/Analytics';
import Reports from '../Reports/Reports';

import './Dashboard.css';

const Dashboard = ({
  currentUser,
  reports,
  onAddReport,
  onDeleteReport,
  onLogout,
}) => {
  const [viewMode, setViewMode] = useState('dashboard'); // dashboard | analytics | reports | students | settings
  const [selectedReportId, setSelectedReportId] = useState(null);

  // Автоматически выбираем последний загруженный отчет
  const selectedReport = reports.find(r => r.id === selectedReportId) || reports[reports.length - 1];

  const handleFileProcessed = (newReport) => {
    onAddReport(newReport);
    setSelectedReportId(newReport.id);
    setViewMode('dashboard');
  };

  const handleSelectReport = (reportId) => {
    setSelectedReportId(reportId);
    setViewMode('dashboard');
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <BarChart3 className="logo-icon" />
          </div>
          <div>
            <h1>Student Analytics</h1>
            <p className="user-name">{currentUser || 'User'}</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button
            onClick={() => setViewMode('dashboard')}
            className={viewMode === 'dashboard' ? 'nav-active' : 'nav-item'}
          >
            <BarChart3 className="nav-icon" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => setViewMode('analytics')}
            className={viewMode === 'analytics' ? 'nav-active' : 'nav-item'}
          >
            <TrendingUp className="nav-icon" />
            <span>Analytics</span>
          </button>

          <button
            onClick={() => setViewMode('reports')}
            className={viewMode === 'reports' ? 'nav-active' : 'nav-item'}
          >
            <FileText className="nav-icon" />
            <span>Reports</span>
          </button>

          <button
            onClick={() => setViewMode('students')}
            className={viewMode === 'students' ? 'nav-active' : 'nav-item'}
          >
            <Users className="nav-icon" />
            <span>Students</span>
          </button>

          <button
            onClick={() => setViewMode('settings')}
            className={viewMode === 'settings' ? 'nav-active' : 'nav-item'}
          >
            <Settings className="nav-icon" />
            <span>Settings</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <button onClick={onLogout} className="logout-button">
            <LogOut className="nav-icon" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {viewMode === 'dashboard' && (
          <MainDashboard
            currentUser={currentUser}
            reports={reports}
            selectedReport={selectedReport}
            onFileProcessed={handleFileProcessed}
            onSelectReport={handleSelectReport}
          />
        )}

        {viewMode === 'analytics' && (
          <Analytics reports={reports} selectedReport={selectedReport} />
        )}

        {viewMode === 'reports' && (
          <Reports
            reports={reports}
            onDeleteReport={onDeleteReport}
            onSelectReport={handleSelectReport}
          />
        )}

        {(viewMode === 'students' || viewMode === 'settings') && (
          <div className="coming-soon">
            <div className="coming-soon-icon">
              {viewMode === 'students' ? <Users /> : <Settings />}
            </div>
            <h2>
              {viewMode === 'students' ? 'Student Management' : 'Settings'}
            </h2>
            <p>Feature coming soon</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;