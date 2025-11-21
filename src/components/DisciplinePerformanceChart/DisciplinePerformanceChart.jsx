// src/components/DisciplinePerformanceChart/DisciplinePerformanceChart.jsx
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './DisciplinePerformanceChart.css';

const DisciplinePerformanceChart = ({ data }) => {
  // Вычисляем средний балл по дисциплинам
  const disciplines = [...new Set(data.map(s => s.discipline))];

  const chartData = disciplines
    .map(discipline => {
      const disciplineStudents = data.filter(s => s.discipline === discipline);
      const avgScore =
        disciplineStudents.reduce((sum, s) => sum + s.finalScore, 0) / disciplineStudents.length;

      return {
        discipline: discipline.length > 15 ? discipline.substring(0, 15) + '...' : discipline,
        score: Number(avgScore.toFixed(1)),
        students: disciplineStudents.length,
        fullName: discipline,
      };
    })
    .sort((a, b) => b.score - a.score);

  return (
    <div className="discipline-chart-container">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            type="number"
            domain={[0, 100]}
            tick={{ fill: '#6b7280', fontSize: 12 }}
            axisLine={{ stroke: '#d1d5db' }}
          />
          <YAxis
            dataKey="discipline"
            type="category"
            width={120}
            tick={{ fill: '#6b7280', fontSize: 11 }}
            axisLine={{ stroke: '#d1d5db' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '8px 12px',
            }}
            cursor={{ fill: 'rgba(249, 115, 22, 0.1)' }}
            formatter={(value, name, props) => {
              if (name === 'score') {
                return [
                  <>
                    <div className="tooltip-title">{props.payload.fullName}</div>
                    <div>Средний балл: {value}</div>
                    <div className="tooltip-students">
                      Студентов: {props.payload.students}
                    </div>
                  </>,
                  '',
                ];
              }
              return [value, name];
            }}
          />
          <Bar dataKey="score" fill="#f97316" radius={[0, 8, 8, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DisciplinePerformanceChart;