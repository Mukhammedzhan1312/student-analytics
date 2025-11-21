// src/components/GPAChart/GPAChart.jsx
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './GPAChart.css';

const GPAChart = ({ data }) => {
  const courses = [1, 2, 3, 4];

  const chartData = courses
    .map(course => {
      const courseStudents = data.filter(s => s.course === course);
      const avgGPA =
        courseStudents.length > 0
          ? courseStudents.reduce((sum, s) => sum + s.gpa, 0) / courseStudents.length
          : 0;

      return {
        course: `${course} курс`,
        gpa: Number(avgGPA.toFixed(2)),
        students: courseStudents.length,
      };
    })
    .filter(item => item.students > 0);

  return (
    <div className="gpa-chart-container">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="course"
            tick={{ fill: '#6b7280', fontSize: 12 }}
            axisLine={{ stroke: '#d1d5db' }}
          />
          <YAxis
            domain={[0, 4]}
            tick={{ fill: '#6b7280', fontSize: 12 }}
            axisLine={{ stroke: '#d1d5db' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '8px 12px',
            }}
            cursor={{ fill: 'rgba(147, 51, 234, 0.1)' }}
            formatter={(value, name, props) => {
              if (name === 'gpa') {
                return [
                  <>
                    <div className="tooltip-gpa">GPA: {value.toFixed(2)}</div>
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
          <Bar dataKey="gpa" fill="#9333ea" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default GPAChart;