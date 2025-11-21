// src/components/FileUpload/FileUpload.jsx
import { useState, useCallback } from 'react';
import { Upload, FileSpreadsheet, CheckCircle, AlertCircle } from 'lucide-react';
import './FileUpload.css';

const FileUpload = ({ onFileProcessed }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [fileName, setFileName] = useState('');
  const [status, setStatus] = useState('idle'); // idle | success | error

  // Генерация мок-данных (20 студентов)
  const generateMockData = () => {
    const disciplines = [
      'Programming',
      'Design Thinking',
      'Databases',
      'Web Development',
      'Algorithms',
      'Mathematics',
    ];

    const names = [
      'Ivanov Ivan',
      'Petrova Anna',
      'Sidorov Dmitry',
      'Kozlova Ekaterina',
      'Morozov Alexey',
      'Novikova Olga',
      'Volkov Mikhail',
      'Sokolova Maria',
      'Lebedev Artem',
      'Egorova Tatiana',
      'Vasiliev Nikita',
      'Popova Victoria',
      'Zaitsev Maxim',
      'Fedorova Daria',
      'Mikhailov Ilya',
      'Kuznetsova Sofia',
      'Pavlov Artemiy',
      'Romanova Anastasia',
      'Semenov Vladislav',
      'Grigorieva Polina',
    ];

    const students = [];
    for (let i = 0; i < 20; i++) {
      const att1 = Math.floor(Math.random() * 30) + 10;
      const att2 = Math.floor(Math.random() * 30) + 10;
      const finalScore = att1 + att2;

      const gpa =
        finalScore >= 87 ? 4.0 :
        finalScore >= 80 ? 3.67 :
        finalScore >= 74 ? 3.33 :
        finalScore >= 67 ? 3.0 :
        finalScore >= 64 ? 2.67 :
        finalScore >= 60 ? 2.33 :
        finalScore >= 55 ? 2.0 :
        finalScore >= 50 ? 1.67 : 1.0;

      students.push({
        id: `student-${i + 1}`,
        fullName: names[i],
        iin: Math.floor(100000000000 + Math.random() * 900000000000).toString(),
        course: Math.floor(Math.random() * 4) + 1,
        discipline: disciplines[Math.floor(Math.random() * disciplines.length)],
        attestation1: att1,
        attestation2: att2,
        finalScore,
        gpa,
        absences: Math.floor(Math.random() * 10),
      });
    }
    return students;
  };

  // AI Insights (английский)
  const generateAIInsights = (data) => {
    const insights = [];
    const avgScore = data.reduce((s, st) => s + st.finalScore, 0) / data.length;
    const lowPerformers = data.filter(s => s.finalScore < 50).length;
    const highAbsences = data.filter(s => s.absences > 5).length;

    if (avgScore < 60) {
      insights.push('Warning: Group average score is below 60%. Extra classes recommended.');
    } else if (avgScore > 80) {
      insights.push('Excellent results! Group average exceeds 80%.');
    } else {
      insights.push('Average performance. There is room for improvement.');
    }

    if (lowPerformers > 0) {
      insights.push(`${lowPerformers} students have critically low scores (<50). Individual support needed.`);
    }

    if (highAbsences > 0) {
      insights.push(`${highAbsences} students have high absence rate (>5). Attendance monitoring required.`);
    }

    insights.push('Recommendation: Schedule consultations for students with scores below 60.');

    return insights;
  };

  const processFile = useCallback(() => {
    setIsProcessing(true);
    setStatus('idle');

    setTimeout(() => {
      const data = generateMockData();

      const metrics = {
        averageScore: data.reduce((s, st) => s + st.finalScore, 0) / data.length,
        successRate: (data.filter(s => s.finalScore >= 50).length / data.length) * 100,
        totalStudents: data.length,
        averageGPA: data.reduce((s, st) => s + st.gpa, 0) / data.length,
      };

      const report = {
        id: `report-${Date.now()}`,
        fileName: fileName || 'mock-data.xlsx',
        uploadDate: new Date().toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        metrics,
        data,
        aiInsights: generateAIInsights(data),
      };

      setIsProcessing(false);
      setStatus('success');

      setTimeout(() => {
        onFileProcessed(report);
      }, 1200);
    }, 2000);
  }, [fileName, onFileProcessed]);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && (file.name.endsWith('.xlsx') || file.name.endsWith('.xls'))) {
      setFileName(file.name);
      processFile();
    } else {
      setStatus('error');
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      processFile();
    }
  };

  return (
    <div className="file-upload-container">
      <div className="upload-card">
        <h2>Upload Excel File</h2>
        <p className="subtitle">Drop your student data file for instant analysis</p>

        <div
          className={`drop-zone ${isDragging ? 'dragging' : ''} ${isProcessing ? 'processing' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {isProcessing ? (
            <div className="processing-state">
              <div className="spinner"></div>
              <p>Processing file...</p>
              <p className="file-name">{fileName}</p>
            </div>
          ) : status === 'success' ? (
            <div className="success-state">
              <CheckCircle className="success-icon" />
              <p>File processed successfully!</p>
              <p className="small">Redirecting to dashboard...</p>
            </div>
          ) : (
            <>
              <Upload className="upload-icon" />
              <p>Drag & drop Excel file here</p>
              <p className="small">or click to browse</p>
              <p className="formats">Supported: .xlsx, .xls</p>

              <input
                type="file"
                id="file-input"
                accept=".xlsx,.xls"
                onChange={handleFileSelect}
                className="hidden-input"
              />
              <label htmlFor="file-input" className="upload-button">
                <FileSpreadsheet className="btn-icon" />
                Choose File
              </label>
            </>
          )}
        </div>

        {status === 'error' && (
          <div className="error-alert">
            <AlertCircle className="alert-icon" />
            <div>
              <p>Invalid file format</p>
              <p className="small">Please select a valid Excel file (.xlsx or .xls)</p>
            </div>
          </div>
        )}

        <div className="requirements-box">
          <h3>File Requirements:</h3>
          <ul>
            <li>Columns: Full Name, IIN, Year, Subject, Attestation 1, Attestation 2, Final Score, GPA, Absences</li>
            <li>First row must contain column headers</li>
            <li>Scores must be numeric values</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;