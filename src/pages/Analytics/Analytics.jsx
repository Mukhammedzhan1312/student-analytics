// src/pages/Analytics/Analytics.jsx
import { useState } from 'react';
import { Filter, TrendingUp, AlertTriangle, CheckCircle2, AlertCircle, Users, Award } from 'lucide-react';

import DisciplinePerformanceChart from '../../components/DisciplinePerformanceChart/DisciplinePerformanceChart';
import GPAChart from '../../components/GPAChart/GPAChart';
import ScoreDistributionChart from '../../components/ScoreDistributionChart/ScoreDistributionChart';
import SuccessRateChart from '../../components/SuccessRateChart/SuccessRateChart';

import './Analytics.css';
//reports
const Analytics = ({ selectedReport }) => {
  const [groupFilter, setGroupFilter] = useState('all');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  if (!selectedReport) {
    return (
      <div className="no-data-screen">
        <TrendingUp className="icon-large" />
        <h2>No data available</h2>
        <p>Upload an Excel file to see analytics</p>
      </div>
    );
  }

  const data = selectedReport.data;
  // const totalStudents = data.length;

  // Top 5 students
  const topStudents = [...data]
    .sort((a, b) => b.gpa - a.gpa)
    .slice(0, 5);

  // At-risk students
  const atRiskStudents = data
    .filter(s => s.finalScore < 50 || s.gpa < 2.0)
    .slice(0, 5);

  // Grade distribution for SuccessRateChart
  const gradeCount = { A: 0, B: 0, C: 0, D: 0, F: 0 };
  data.forEach(s => {
    if (s.finalScore >= 87) gradeCount.A++;
    else if (s.finalScore >= 74) gradeCount.B++;
    else if (s.finalScore >= 60) gradeCount.C++;
    else if (s.finalScore >= 50) gradeCount.D++;
    else gradeCount.F++;
  });

  return (
    <div className="analytics-page">
      {/* Header */}
      <div className="page-header">
        <h1>Analytics Dashboard</h1>
        <p>Detailed performance analysis</p>
      </div>

      {/* Filters */}
      <div className="filters-card">
        <div className="filters-header">
          <Filter className="icon-small" />
          <h3>Filters</h3>
        </div>
        <div className="filters-grid">
          <select value={groupFilter} onChange={(e) => setGroupFilter(e.target.value)}>
            <option value="all">All Groups</option>
            <option value="1">1st Year</option>
            <option value="2">2nd Year</option>
            <option value="3">3rd Year</option>
            <option value="4">4th Year</option>
          </select>

          <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)}>
            <option value="all">All Subjects</option>
            {/* Здесь можно добавить реальные предметы из данных */}
          </select>

          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Students</option>
            <option value="excellent">Top Students</option>
            <option value="risk">At Risk</option>
          </select>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        <div className="chart-card">
          <h3>Performance by Subject</h3>
          <DisciplinePerformanceChart data={data} />
        </div>

        <div className="chart-card">
          <h3>Average GPA by Year</h3>
          <GPAChart data={data} />
        </div>

        <div className="chart-card">
          <h3>Score Distribution</h3>
          <ScoreDistributionChart data={data} />
        </div>

        <div className="chart-card">
          <h3>Success Rate (Grades)</h3>
          <SuccessRateChart gradeDistribution={gradeCount} />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bottom-grid">
        {/* Top Students */}
        <div className="info-card">
          <div className="card-title">
            <Award className="icon-small" />
            <h3>Top Students</h3>
          </div>
          <div className="student-list">
            {topStudents.map((student, index) => (
              <div key={student.id} className="student-item">
                <div className={`rank-badge rank-${index + 1}`}>
                  {index + 1}
                </div>
                <div className="student-info">
                  <p className="student-name">{student.fullName}</p>
                  <p className="student-group">Year {student.course}</p>
                </div>
                <div className="student-gpa">
                  <span>GPA: {student.gpa.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* At Risk Students */}
        <div className="info-card risk-card">
          <div className="card-title">
            <AlertTriangle className="icon-small" />
            <h3>At Risk Students</h3>
          </div>

          {atRiskStudents.length === 0 ? (
            <div className="no-risk">
              <CheckCircle2 className="icon-success" />
              <p>All students are doing well!</p>
            </div>
          ) : (
            <div className="risk-list">
              {atRiskStudents.map(student => (
                <div key={student.id} className="risk-student">
                  <div>
                    <p className="student-name">{student.fullName}</p>
                    <p className="student-group">Year {student.course}</p>
                  </div>
                  <div className="risk-tags">
                    <span className="tag-low-gpa">Low GPA</span>
                    {student.absences > 5 && <span className="tag-absent">High Absences</span>}
                  </div>
                  <p className="risk-stats">
                    GPA: {student.gpa.toFixed(2)} • Absences: {student.absences || 0}
                  </p>
                </div>
              ))}
              <button className="contact-button">
                Contact Parents
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;