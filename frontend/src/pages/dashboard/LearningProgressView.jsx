import React, { useEffect, useState } from 'react';
import { analyticsApi } from '../../services/api';
import { TrendingUp, Award, Clock, BookOpen, Target } from 'lucide-react';
import { Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend);

export default function LearningProgressView() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsApi
      .getAnalytics()
      .then((res) => setData(res))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Aggregating learning analytics...</div>;
  }

  const subjectAccuracy = data?.subjectAccuracy || [];
  const masteryTrend = data?.masteryTrend || [];

  const subjectChart = {
    labels: subjectAccuracy.length ? subjectAccuracy.map((s) => s.label) : ['No Courses Enrolled'],
    datasets: [
      {
        label: 'Average Accuracy %',
        data: subjectAccuracy.length ? subjectAccuracy.map((s) => s.value) : [0],
        backgroundColor: '#1d4ed8',
        borderRadius: 6,
      },
    ],
  };

  const trendChart = {
    labels: masteryTrend.length ? masteryTrend.map((m) => m.label) : ['No Submissions'],
    datasets: [
      {
        label: 'Quiz Score Trend %',
        data: masteryTrend.length ? masteryTrend.map((m) => m.value) : [0],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.35,
        fill: true,
        pointBackgroundColor: '#10b981',
        pointRadius: 5,
      },
    ],
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>Learning Progress & Analytics</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Real performance data showing subject-wise accuracy and longitudinal mastery progression
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
        {/* Subject-wise Performance */}
        <div className="panel" style={{ margin: 0 }}>
          <div className="panel-header">
            <div>
              <h3 className="panel-title">Subject-Wise Performance</h3>
              <p className="panel-subtitle">Average accuracy aggregated across quiz topics</p>
            </div>
            <Award size={22} color="var(--primary)" />
          </div>

          <div style={{ height: '280px' }}>
            <Bar
              data={subjectChart}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: { beginAtZero: true, max: 100, grid: { color: '#f1f5f9' } },
                  x: { grid: { display: false } },
                },
              }}
            />
          </div>
        </div>

        {/* Longitudinal Accuracy Progression */}
        <div className="panel" style={{ margin: 0 }}>
          <div className="panel-header">
            <div>
              <h3 className="panel-title">Accuracy Improvement Trend</h3>
              <p className="panel-subtitle">Quiz performance progression across dates</p>
            </div>
            <TrendingUp size={22} color="#10b981" />
          </div>

          <div style={{ height: '280px' }}>
            <Line
              data={trendChart}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: { beginAtZero: true, max: 100, grid: { color: '#f1f5f9' } },
                  x: { grid: { display: false } },
                },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
