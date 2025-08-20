import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function PieChart({ data, labels }) {
  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24'],
        borderColor: '#ffffff',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '260px' }}>
      <Pie data={chartData} options={options} />
      <div className="task-count">{data.reduce((a, b) => a + b, 0)} Task(s)</div>
    </div>
  );
}
