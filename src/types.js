// src/types.js
// Здесь просто описываем структуру данных как обычные объекты (для JSDoc)

export const StudentDataShape = {
  id: 'string',
  fullName: 'string',
  iin: 'string',
  course: 1,
  discipline: 'string',
  attestation1: 0,
  attestation2: 0,
  finalScore: 0,
  gpa: 0,
  absences: 0,
};

/**
 * @typedef {Object} StudentData
 * @property {string} id
 * @property {string} fullName
 * @property {string} iin
 * @property {number} course
 * @property {string} discipline
 * @property {number} attestation1
 * @property {number} attestation2
 * @property {number} finalScore
 * @property {number} gpa
 * @property {number} absences
 */

/**
 * @typedef {Object} Report
 * @property {string} id
 * @property {string} fileName
 * @property {string} uploadDate
 * @property {Object} metrics
 * @property {number} metrics.averageScore
 * @property {number} metrics.successRate
 * @property {number} metrics.totalStudents
 * @property {number} metrics.averageGPA
 * @property {StudentData[]} data
 * @property {string[]} aiInsights
 */