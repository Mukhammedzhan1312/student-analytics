// src/components/SuccessRateChart/SuccessRateChart.jsx
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import './SuccessRateChart.css';

const COLORS = {
  A: '#22c55e',
  B: '#3b82f6',
  C: '#eab308',
  D: '#f97316',
  F: '#ef4444',
};

const LABELS = {
  A: 'A (87–100)',
  B: 'B (74–86)',
  C: 'C (60–73)',
  D: 'D (50–59)',
  F: 'F (below 50)',
};

const SuccessRateChart = ({ gradeDistribution }) => {
  const data = Object.entries(gradeDistribution).map(([grade, count]) => ({
    name: LABELS[grade] || grade,
    value: count,
    color: COLORS[grade] || '#6b7280',
  }));

  // Функция для показа процентов на пироге
  const renderCustomLabel = (entry) => {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    const percent = ((entry.value / total) * 100).toFixed(1);
    return `${percent}%`;
  };

  return (
    <div className="success-rate-chart">
      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={90}
            label={renderCustomLabel}
            labelLine={false}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '10px',
            }}
          />
          <Legend
            verticalAlign="bottom"
            height={40}
            iconType="circle"
            wrapperStyle={{ fontSize: '13px', paddingTop: '10px' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SuccessRateChart;