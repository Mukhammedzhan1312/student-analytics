// // src/App.jsx
// import { useState } from 'react';
// import AuthScreen from '@/pages/Auth/AuthScreen';
// import Dashboard from '@/pages/Dashboard/Dashboard';
// import MainDashboard from '@/pages/MainDashboard/MainDashboard';
// import Analytics from '@/pages/Analytics/Analytics';
// import Reports from '@/pages/Reports/Reports';
// import FileUpload from '@/components/FileUpload/FileUpload';

// function App() {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [currentUser, setCurrentUser] = useState('');
//   const [reports, setReports] = useState([]);
//   const [selectedReportId, setSelectedReportId] = useState(null);

//   const selectedReport = reports.find(r => r.id === selectedReportId) || reports[reports.length - 1];

//   const handleLogin = (email) => {
//     setCurrentUser(email.split('@')[0]);
//     setIsAuthenticated(true);
//   };

//   const handleLogout = () => {
//     setIsAuthenticated(false);
//     setCurrentUser('');
//     setReports([]);
//     setSelectedReportId(null);
//   };

//   const handleAddReport = (newReport) => {
//     setReports(prev => [...prev, newReport]);
//     setSelectedReportId(newReport.id);
//   };

//   const handleDeleteReport = (reportId) => {
//     setReports(prev => prev.filter(r => r.id !== reportId));
//     if (selectedReportId === reportId) {
//       setSelectedReportId(reports[reports.length - 2]?.id || null);
//     }
//   };

//   const handleSelectReport = (reportId) => {
//     setSelectedReportId(reportId);
//   };

//   if (!isAuthenticated) {
//     return <AuthScreen onAuth={handleLogin} onBack={() => {}} />;
//   }

//   return (
//     <Dashboard
//       currentUser={currentUser}
//       reports={reports}
//       selectedReport={selectedReport}
//       onAddReport={handleAddReport}
//       onDeleteReport={handleDeleteReport}
//       onLogout={handleLogout}
//       onSelectReport={handleSelectReport}
//     />
//   );
// }

// export default App;

// src/App.jsx
import { useState, useEffect } from 'react';

// Pages
import WelcomeScreen from './pages/Welcome/WelcomeScreen.jsx';
import AuthScreen from './pages/Auth/AuthScreen.jsx';
import Dashboard from './pages/Dashboard/Dashboard.jsx';

// Подключаем типы для JSDoc (чтобы редактор понимал структуру)
import './types.js';

/** @type {import('./types.js').Report[]} */
const emptyReports = [];

export default function App() {
  const [appState, setAppState] = useState('welcome'); // 'welcome' | 'auth' | 'dashboard'
  const [currentUser, setCurrentUser] = useState(null);
  const [reports, setReports] = useState(emptyReports);

  // Автологин при загрузке
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    const savedReports = localStorage.getItem('reports');

    if (savedUser) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCurrentUser(savedUser);
      setAppState('dashboard');

      if (savedReports) {
        try {
          setReports(JSON.parse(savedReports));
        // eslint-disable-next-line no-unused-vars
        } catch (e) {
          console.error('Не удалось загрузить отчёты');
        }
      }
    }
  }, []);

  const handleLogin = (email) => {
    setCurrentUser(email);
    localStorage.setItem('currentUser', email);
    setAppState('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setReports([]);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('reports');
    setAppState('welcome');
  };

  const handleAddReport = (newReport) => {
    const updated = [...reports, newReport];
    setReports(updated);
    localStorage.setItem('reports', JSON.stringify(updated));
  };

  const handleDeleteReport = (reportId) => {
    const updated = reports.filter(r => r.id !== reportId);
    setReports(updated);
    localStorage.setItem('reports', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {appState === 'welcome' && (
        <WelcomeScreen onGetStarted={() => setAppState('auth')} />
      )}

      {appState === 'auth' && (
        <AuthScreen
          onAuth={handleLogin}
          onBack={() => setAppState('welcome')}
        />
      )}

      {appState === 'dashboard' && currentUser && (
        <Dashboard
          currentUser={currentUser}
          reports={reports}
          onAddReport={handleAddReport}
          onDeleteReport={handleDeleteReport}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}