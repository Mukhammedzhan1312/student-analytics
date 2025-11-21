// src/components/ScoreDistributionChart/ScoreDistributionChart.jsx
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import './ScoreDistributionChart.css';

const ScoreDistributionChart = ({ data }) => {
  // Диапазоны баллов и цвета
  const ranges = [
    { label: '0-20', min: 0, max: 20, color: '#ef4444' },
    { label: '21-40', min: 21, max: 40, color: '#f97316' },
    { label: '41-60', min: 41, max: 60, color: '#eab308' },
    { label: '61-80', min: 61, max: 80, color: '#3b82f6' },
    { label: '81-100', min: 81, max: 100, color: '#22c55e' },
  ];

  // Считаем сколько студентов в каждом диапазоне
  const chartData = ranges.map(item => ({
    range: item.label,
    count: data.filter(s => s.finalScore >= item.min && s.finalScore <= item.max).length,
    color: item.color,
  }));

  return (
    <div className="score-distribution-chart">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="range" tick={{ fill: '#6b7280', fontSize: 12 }} />
          <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '10px',
            }}
            cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }}
          />
          <Bar dataKey="count" radius={[8, 8, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ScoreDistributionChart;