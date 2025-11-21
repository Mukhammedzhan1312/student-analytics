// src/pages/MainDashboard/MainDashboard.jsx
// import { useState } from 'react';
import {
  Upload,
  FileText,
  ArrowUp,
  ArrowDown,
  TrendingUp,
  Users,
  FileSpreadsheet,
  CheckCircle2,
  Calendar,
  Eye,
} from 'lucide-react';

import FileUpload from '../../components/FileUpload/FileUpload';
import './MainDashboard.css';

const MainDashboard = ({
  currentUser,
  reports,
  selectedReport,
  onFileProcessed,
  onSelectReport,
}) => {
  const recentReports = reports.slice(-3).reverse();

  return (
    <div className="main-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <h1>Student Performance System</h1>
        <p>Welcome back, {currentUser || 'User'}!</p>
        <div className="last-update">
          Last updated: {new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      </div>

      {/* Success Banner */}
      {selectedReport && (
        <div className="success-banner">
          <FileText className="banner-icon" />
          <div>
            <h3>Data loaded successfully</h3>
            <p>
              File <strong>{selectedReport.fileName}</strong> has been processed.
              Analytics are ready.
            </p>
            <div className="status-tags">
              <span>Analysis Complete</span>
              <span>Data Processed</span>
              <span>Ready for Comparison</span>
              <span>Visualization Available</span>
            </div>
          </div>
        </div>
      )}

      {/* Metrics Grid */}
      {selectedReport && (
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-icon purple">
              <TrendingUp />
            </div>
            <div className="metric-trend up">+1.7%</div>
            <p>Total Students</p>
            <h3>{selectedReport.metrics.totalStudents}</h3>
          </div>

          <div className="metric-card">
            <div className="metric-icon blue">
              <FileSpreadsheet />
            </div>
            <div className="metric-trend up">+8.1%</div>
            <p>Average Score</p>
            <h3>{selectedReport.metrics.averageScore.toFixed(1)}</h3>
          </div>

          <div className="metric-card">
            <div className="metric-icon green">
              <CheckCircle2 />
            </div>
            <div className="metric-trend up">+3.2%</div>
            <p>Success Rate</p>
            <h3>{selectedReport.metrics.successRate.toFixed(1)}%</h3>
          </div>

          <div className="metric-card">
            <div className="metric-icon orange">
              <Users />
            </div>
            <div className="metric-trend down">-0.8</div>
            <p>Current Year Students</p>
            <h3>{selectedReport.data.filter(s => s.course === 3).length}</h3>
          </div>
        </div>
      )}

      {/* Two Column Section */}
      <div className="content-grid">
        {/* Upload Area */}
        <div className="upload-section">
          <h3>Upload New File</h3>
          <FileUpload onFileProcessed={onFileProcessed} />
        </div>

        {/* Recent Reports */}
        <div className="recent-reports">
          <h3>Recent Uploads</h3>
          {recentReports.length === 0 ? (
            <div className="empty-state">
              <FileText className="empty-icon" />
              <p>No files uploaded yet</p>
            </div>
          ) : (
            <div className="report-list">
              {recentReports.map(report => (
                <div
                  key={report.id}
                  className="report-item"
                  onClick={() => onSelectReport?.(report.id)}
                >
                  <div className="report-icon">
                    <FileSpreadsheet />
                  </div>
                  <div className="report-info">
                    <p className="file-name">{report.fileName}</p>
                    <div className="upload-date">
                      <Calendar className="small-icon" />
                      {report.uploadDate}
                    </div>
                  </div>
                  <button className="view-button">
                    <Eye className="small-icon" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Analyses Table */}
      {reports.length > 0 && (
        <div className="analyses-table">
          <div className="table-header">
            <h3>Recent Analyses</h3>
            <button className="view-all">View All →</button>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>File</th>
                  <th>Date</th>
                  <th>Students</th>
                  <th>Avg Score</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {reports.slice(-5).reverse().map((report, i) => (
                  <tr key={report.id}>
                    <td>
                      <div className="file-cell">
                        <FileSpreadsheet className="table-icon" />
                        <span>{report.fileName}</span>
                      </div>
                    </td>
                    <td>
                      <div className="date-cell">
                        <Calendar className="small-icon" />
                        {new Date(report.uploadDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </div>
                    </td>
                    <td>{report.metrics.totalStudents}</td>
                    <td>{report.metrics.averageScore.toFixed(1)}</td>
                    <td>
                      {i === 0 ? (
                        <span className="status-active">Active</span>
                      ) : (
                        <span className="status-processed">Processed</span>
                      )}
                    </td>
                    <td>
                      <button
                        className="action-link"
                        onClick={() => onSelectReport?.(report.id)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default MainDashboard;