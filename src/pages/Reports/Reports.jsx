// src/pages/Reports/Reports.jsx
import { FileSpreadsheet, Trash2, Eye, Calendar } from 'lucide-react';
import './Reports.css';

const Reports = ({ reports, onSelectReport, onDeleteReport }) => {
  if (reports.length === 0) {
    return (
      <div className="empty-state">
        <FileSpreadsheet className="empty-icon" />
        <h3>No reports yet</h3>
        <p>Upload Excel files to generate reports. All reports will appear here.</p>
      </div>
    );
  }

  return (
    <div className="reports-page">
      {/* Header */}
      <div className="page-header">
        <h2>Report History</h2>
        <p>Total reports: {reports.length}</p>
      </div>

      {/* Reports Grid */}
      <div className="reports-grid">
        {reports.map((report) => (
          <div key={report.id} className="report-card">
            <div className="report-header">
              <div className="file-icon">
                <FileSpreadsheet />
              </div>
              <div className="file-info">
                <h3 className="file-name">{report.fileName}</h3>
                <div className="upload-date">
                  <Calendar className="small-icon" />
                  {report.uploadDate}
                </div>
              </div>
            </div>

            {/* Metrics */}
            <div className="metrics-grid">
              <div className="metric blue">
                <span>Avg Score</span>
                <strong>{report.metrics.averageScore.toFixed(1)}</strong>
              </div>
              <div className="metric green">
                <span>Success Rate</span>
                <strong>{report.metrics.successRate.toFixed(1)}%</strong>
              </div>
              <div className="metric purple">
                <span>Avg GPA</span>
                <strong>{report.metrics.averageGPA.toFixed(2)}</strong>
              </div>
              <div className="metric gray">
                <span>Students</span>
                <strong>{report.metrics.totalStudents}</strong>
              </div>
            </div>

            {/* Actions */}
            <div className="report-actions">
              <button
                onClick={() => onSelectReport(report.id)}
                className="btn-view"
              >
                <Eye className="btn-icon" />
                View Report
              </button>
              <button
                onClick={() => {
                  if (window.confirm('Delete this report?')) {
                    onDeleteReport(report.id);
                  }
                }}
                className="btn-delete"
              >
                <Trash2 className="btn-icon" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Features Box */}
      <div className="features-box">
        <h3>Report Features:</h3>
        <ul>
          <li>Detailed statistics for each uploaded file</li>
          <li>Export to PDF, PPTX, or Excel</li>
          <li>Copy individual metrics to clipboard</li>
          <li>Compare results across groups and semesters</li>
          <li>Automatic AI insights and recommendations</li>
        </ul>
      </div>
    </div>
  );
};

export default Reports;