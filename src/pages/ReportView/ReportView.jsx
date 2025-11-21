// src/pages/ReportView/ReportView.jsx
import { useState } from 'react';
import {
  Download,
  Copy,
  Check,
  FileText,
  Presentation,
  Table as TableIcon,
  Brain,
  TrendingUp,
} from 'lucide-react';

import ScoreDistributionChart from '../../components/ScoreDistributionChart/ScoreDistributionChart';
import SuccessRateChart from '../../components/SuccessRateChart/SuccessRateChart';
import GPAChart from '../../components/GPAChart/GPAChart';
import DisciplinePerformanceChart from '../../components/DisciplinePerformanceChart/DisciplinePerformanceChart';
import './ReportView.css';

const ReportView = ({ report }) => {
  const [copiedMetric, setCopiedMetric] = useState(null);

  const handleCopyMetric = (metric, value) => {
    navigator.clipboard.writeText(`${metric}: ${value}`);
    setCopiedMetric(metric);
    setTimeout(() => setCopiedMetric(null), 2000);
  };

  const handleExport = (format) => {
    alert(`Exporting report as ${format.toUpperCase()}...\nIn production: file download would start.`);
  };

  // Grade distribution (A, B, C, D, F)
  const gradeDistribution = report.data.reduce((acc, student) => {
    const grade =
      student.finalScore >= 87 ? 'A' :
      student.finalScore >= 74 ? 'B' :
      student.finalScore >= 60 ? 'C' :
      student.finalScore >= 50 ? 'D' : 'F';
    acc[grade] = (acc[grade] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="report-view">
      {/* Header */}
      <div className="report-header">
        <div>
          <h2>{report.fileName}</h2>
          <p className="upload-date">Uploaded on {report.uploadDate}</p>
        </div>
        <div className="export-buttons">
          <button onClick={() => handleExport('pdf')} className="btn-pdf">
            <FileText className="icon" /> PDF
          </button>
          <button onClick={() => handleExport('pptx')} className="btn-pptx">
            <Presentation className="icon" /> PPTX
          </button>
          <button onClick={() => handleExport('excel')} className="btn-excel">
            <TableIcon className="icon" /> Excel
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <span>Average Score</span>
            <button onClick={() => handleCopyMetric('Average Score', report.metrics.averageScore.toFixed(1))}>
              {copiedMetric === 'Average Score' ? <Check className="check" /> : <Copy className="copy" />}
            </button>
          </div>
          <h3>{report.metrics.averageScore.toFixed(1)}</h3>
          <p>out of 100 points</p>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span>Success Rate</span>
            <button onClick={() => handleCopyMetric('Success Rate', `${report.metrics.successRate.toFixed(1)}%`)}>
              {copiedMetric === 'Success Rate' ? <Check className="check" /> : <Copy className="copy" />}
            </button>
          </div>
          <h3>{report.metrics.successRate.toFixed(1)}%</h3>
          <p>students passed</p>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span>Average GPA</span>
            <button onClick={() => handleCopyMetric('Average GPA', report.metrics.averageGPA.toFixed(2))}>
              {copiedMetric === 'Average GPA' ? <Check className="check" /> : <Copy className="copy" />}
            </button>
          </div>
          <h3>{report.metrics.averageGPA.toFixed(2)}</h3>
          <p>out of 4.0</p>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span>Total Students</span>
            <button onClick={() => handleCopyMetric('Total Students', report.metrics.totalStudents)}>
              {copiedMetric === 'Total Students' ? <Check className="check" /> : <Copy className="copy" />}
            </button>
          </div>
          <h3>{report.metrics.totalStudents}</h3>
          <p>in this report</p>
        </div>
      </div>

      {/* AI Insights */}
      <div className="ai-insights">
        <div className="insights-header">
          <Brain className="brain-icon" />
          <h3>AI Analysis & Recommendations</h3>
        </div>
        <div className="insights-list">
          {report.aiInsights.map((insight, i) => (
            <div key={i} className="insight-item">
              {insight}
            </div>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-title">
            <TrendingUp className="chart-icon blue" />
            <h3>Score Distribution</h3>
          </div>
          <ScoreDistributionChart data={report.data} />
        </div>

        <div className="chart-card">
          <div className="chart-title">
            <TrendingUp className="chart-icon green" />
            <h3>Grade Distribution</h3>
          </div>
          <SuccessRateChart gradeDistribution={gradeDistribution} />
        </div>

        <div className="chart-card">
          <div className="chart-title">
            <TrendingUp className="chart-icon purple" />
            <h3>GPA by Year</h3>
          </div>
          <GPAChart data={report.data} />
        </div>

        <div className="chart-card">
          <div className="chart-title">
            <TrendingUp className="chart-icon orange" />
            <h3>Performance by Subject</h3>
          </div>
          <DisciplinePerformanceChart data={report.data} />
        </div>
      </div>

      {/* Student Table */}
      <div className="student-table-card">
        <h3>Detailed Student Data</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Year</th>
                <th>Subject</th>
                <th className="text-right">Att. 1</th>
                <th className="text-right">Att. 2</th>
                <th className="text-right">Final</th>
                <th className="text-right">GPA</th>
                <th className="text-right">Absences</th>
              </tr>
            </thead>
            <tbody>
              {report.data.map((student) => {
                const gradeClass =
                  student.finalScore >= 87 ? 'grade-a' :
                  student.finalScore >= 74 ? 'grade-b' :
                  student.finalScore >= 60 ? 'grade-c' :
                  student.finalScore >= 50 ? 'grade-d' : 'grade-f';

                return (
                  <tr key={student.id}>
                    <td>{student.fullName}</td>
                    <td>{student.course}</td>
                    <td>{student.discipline}</td>
                    <td className="text-right">{student.attestation1}</td>
                    <td className="text-right">{student.attestation2}</td>
                    <td className="text-right">
                      <span className={`grade-badge ${gradeClass}`}>
                        {student.finalScore}
                      </span>
                    </td>
                    <td className="text-right">{student.gpa.toFixed(2)}</td>
                    <td className={`text-right ${student.absences > 5 ? 'high-absences' : ''}`}>
                      {student.absences}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReportView;