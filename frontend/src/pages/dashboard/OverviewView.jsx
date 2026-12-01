import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { analyticsApi, studyPlanApi } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import {
  BookOpen,
  Target,
  Award,
  AlertTriangle,
  ArrowRight,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Play,
} from 'lucide-react';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function OverviewView() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  // 5-Second Auto-Moving Cards Carousel State
  const [activeCard, setActiveCard] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const fetchOverview = async () => {
    try {
      setLoading(true);
      const res = await analyticsApi.getOverview();
      setData(res);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  // 4 Visual Cards with Expanded Width & Rich Details
  const visualCards = [
    {
      badge: 'FOCUS & RETENTION',
      title: 'Focused Studying',
      subtitle: 'Personalized Daily Study Timetable',
      desc: 'Follow an optimized timetable structured by topic prerequisites, upcoming exam dates, and daily study capacity.',
      image: '/cards/overview_1.png',
      action: () => navigate('/dashboard/study-plan'),
      accentColor: '#38bdf8',
      btnText: 'View Today’s Plan',
    },
    {
      badge: 'ADAPTIVE CURRICULUM',
      title: 'Personalized Learning',
      subtitle: 'Intelligent Weak-Topic Diagnostics',
      desc: 'Machine learning algorithms continuously identify concept gaps and prioritize high-impact revision topics.',
      image: '/cards/overview_2.png',
      action: () => navigate('/dashboard/weak-topics'),
      accentColor: '#fbbf24',
      btnText: 'Inspect Weak Areas',
    },
    {
      badge: 'IMMEDIATE FEEDBACK',
      title: 'Online Quizzes & Practice',
      subtitle: 'Adaptive Difficulty Assessments',
      desc: 'Calibrated multiple-choice questions with instant scoring, topic mastery updates, and detailed answer explanations.',
      image: '/cards/overview_3.png',
      action: () => navigate('/dashboard/quiz'),
      accentColor: '#34d399',
      btnText: 'Start Practice Quiz',
    },
    {
      badge: 'EVIDENCE-BASED MASTERY',
      title: 'Academic Success',
      subtitle: 'Longitudinal Learning Analytics',
      desc: 'Track your subject-wise accuracy progression, study minutes rhythm, and completed milestones over time.',
      image: '/cards/overview_4.png',
      action: () => navigate('/dashboard/progress'),
      accentColor: '#818cf8',
      btnText: 'Explore Analytics',
    },
  ];

  // Automatically advance every 5 seconds (5000ms)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % visualCards.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, visualCards.length]);

  const handleNext = () => {
    setActiveCard((prev) => (prev + 1) % visualCards.length);
  };

  const handlePrev = () => {
    setActiveCard((prev) => (prev - 1 + visualCards.length) % visualCards.length);
  };

  const handleCompleteTask = async (taskId) => {
    try {
      await studyPlanApi.completeTask(taskId);
      fetchOverview();
    } catch (err) {
      alert(err.message || 'Could not complete task');
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '3rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        <p style={{ fontSize: '1.05rem', fontWeight: 600 }}>Loading your personalized learning dashboard...</p>
      </div>
    );
  }

  const metrics = data?.metrics || [
    { label: 'Current Sem Courses', value: '0', detail: 'Active curriculum' },
    { label: 'Average Accuracy', value: '0%', detail: 'From quizzes' },
    { label: 'Study Sessions', value: '0', detail: 'Completed tasks' },
    { label: 'Topics Needing Focus', value: '0', detail: 'Identified gaps' },
  ];

  const weeklyData = data?.weeklyProgress || [];
  const nextTasks = data?.nextTasks || [];
  const weakTopics = data?.weakTopics || [];
  const completionPercent = data?.completionPercent || 0;

  const lineChartData = {
    labels: weeklyData.length ? weeklyData.map((d) => d.label) : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Study Minutes',
        data: weeklyData.length ? weeklyData.map((d) => d.value) : [0, 0, 0, 0, 0, 0, 0],
        borderColor: '#1d4ed8',
        backgroundColor: 'rgba(29, 78, 216, 0.1)',
        fill: true,
        tension: 0.35,
        pointBackgroundColor: '#1d4ed8',
        pointRadius: 4,
      },
    ],
  };

  const doughnutData = {
    labels: ['Completed', 'Remaining'],
    datasets: [
      {
        data: [completionPercent, Math.max(0, 100 - completionPercent)],
        backgroundColor: ['#10b981', '#e2e8f0'],
        borderWidth: 0,
        cutout: '76%',
      },
    ],
  };

  const current = visualCards[activeCard];

  return (
    <div>
      {/* ============================================================== */}
      {/* FULL-WIDTH SHOWCASE CARD WITH INCREASED HEIGHT & AUTO 5S ADVANCE */}
      {/* ============================================================== */}
      <div
        style={{ marginBottom: '2.2rem' }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Main Wide Showcase Card */}
        <div
          style={{
            position: 'relative',
            height: '320px',
            width: '100%',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            border: '2px solid rgba(29, 78, 216, 0.25)',
            boxShadow: '0 12px 32px rgba(15, 39, 68, 0.15)',
            display: 'flex',
            alignItems: 'flex-end',
            padding: '2.8rem 3rem',
            cursor: 'pointer',
            transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
          onClick={current.action}
        >
          {/* Background image with smooth crossfade */}
          <img
            key={current.image}
            src={current.image}
            alt={current.title}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              zIndex: 1,
              animation: 'fadeIn 0.6s ease forwards',
            }}
          />

          {/* Dark Gradient Overlay for Maximum Readability */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(90deg, rgba(15, 39, 68, 0.95) 0%, rgba(15, 39, 68, 0.82) 55%, rgba(15, 39, 68, 0.45) 100%)',
              zIndex: 2,
            }}
          />

          {/* Content */}
          <div style={{ position: 'relative', zIndex: 3, maxWidth: '720px', color: '#ffffff' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.6rem' }}>
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  color: current.accentColor,
                  background: 'rgba(255, 255, 255, 0.12)',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                }}
              >
                {current.badge}
              </span>
            </div>

            <h3 style={{ fontSize: '1.95rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.25, marginBottom: '0.5rem' }}>
              {current.subtitle}
            </h3>

            <p style={{ fontSize: '0.96rem', color: '#e2e8f0', lineHeight: 1.6, marginBottom: '1.4rem', maxWidth: '620px' }}>
              {current.desc}
            </p>

            <button
              onClick={(e) => {
                e.stopPropagation();
                current.action();
              }}
              className="btn-primary"
              style={{
                padding: '10px 24px',
                fontSize: '0.94rem',
                gap: '8px',
                background: current.accentColor,
                color: '#0f172a',
                fontWeight: 700,
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.3)',
              }}
            >
              <span>{current.btnText}</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Slider Indicators & Controls */}
          <div
            style={{
              position: 'absolute',
              bottom: '2rem',
              right: '2.5rem',
              zIndex: 4,
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Dots */}
            <div style={{ display: 'flex', gap: '6px', marginRight: '8px' }}>
              {visualCards.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveCard(i)}
                  style={{
                    width: i === activeCard ? '24px' : '8px',
                    height: '8px',
                    borderRadius: '9999px',
                    background: i === activeCard ? current.accentColor : 'rgba(255, 255, 255, 0.4)',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                  title={`Card ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handlePrev}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                backdropFilter: 'blur(6px)',
                transition: 'background 0.2s',
              }}
              title="Previous Card"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                backdropFilter: 'blur(6px)',
                transition: 'background 0.2s',
              }}
              title="Next Card"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* 4 Primary Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon-wrap" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}>
            <BookOpen size={24} />
          </div>
          <div>
            <div className="stat-label">Current Sem Subjects</div>
            <div className="stat-value">{metrics[0]?.value || 0}</div>
            <div className="stat-detail">{metrics[0]?.detail || 'Active courses'}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrap" style={{ background: 'var(--accent-cyan-soft)', color: 'var(--accent-cyan)' }}>
            <Target size={24} />
          </div>
          <div>
            <div className="stat-label">Quiz Accuracy</div>
            <div className="stat-value">{metrics[1]?.value || '0%'}</div>
            <div className="stat-detail">{metrics[1]?.detail || 'Performance score'}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrap" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
            <Award size={24} />
          </div>
          <div>
            <div className="stat-label">Sessions Finished</div>
            <div className="stat-value">{metrics[2]?.value || 0}</div>
            <div className="stat-detail">{metrics[2]?.detail || 'Study tasks'}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrap" style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}>
            <AlertTriangle size={24} />
          </div>
          <div>
            <div className="stat-label">Focus Areas</div>
            <div className="stat-value">{metrics[3]?.value || 0}</div>
            <div className="stat-detail">{metrics[3]?.detail || 'Need attention'}</div>
          </div>
        </div>
      </div>

      {/* Grid: Charts & Next Tasks */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '1.8rem', marginBottom: '2rem' }}>
        {/* Weekly Study Minutes Chart */}
        <div className="panel" style={{ margin: 0 }}>
          <div className="panel-header">
            <div>
              <h3 className="panel-title">Weekly Learning Rhythm</h3>
              <p className="panel-subtitle">Minutes dedicated to focused study sessions</p>
            </div>
          </div>
          <div style={{ height: '260px' }}>
            <Line
              data={lineChartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
                  x: { grid: { display: false } },
                },
              }}
            />
          </div>
        </div>

        {/* Study Plan Completion Progress Ring */}
        <div className="panel" style={{ margin: 0, display: 'flex', flexDirection: 'column' }}>
          <div className="panel-header">
            <div>
              <h3 className="panel-title">Plan Progress</h3>
              <p className="panel-subtitle">Overall completion status</p>
            </div>
            <Link to="/dashboard/study-plan" style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--primary)' }}>
              View Schedule
            </Link>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', flex: 1 }}>
            <div style={{ width: '140px', height: '140px', position: 'relative' }}>
              <Doughnut data={doughnutData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {completionPercent}%
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>DONE</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }} />
                <span>Completed Tasks</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#e2e8f0' }} />
                <span>Pending Tasks</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Next Tasks & Weak Topics */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '1.8rem' }}>
        {/* Today's Tasks */}
        <div className="panel" style={{ margin: 0 }}>
          <div className="panel-header">
            <div>
              <h3 className="panel-title">Today's Scheduled Tasks</h3>
              <p className="panel-subtitle">Focused study priorities for today</p>
            </div>
            <Link to="/dashboard/study-plan" style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--primary)' }}>
              Full Plan
            </Link>
          </div>

          {nextTasks.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              {nextTasks.map((t) => (
                <div
                  key={t.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    background: 'var(--bg-cream)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-light)',
                  }}
                >
                  <div>
                    <h5 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {t.title}
                    </h5>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      {t.topic} · {t.minutes} mins
                    </p>
                  </div>
                  <button
                    onClick={() => handleCompleteTask(t.id)}
                    className="btn-secondary"
                    style={{ padding: '6px 14px', fontSize: '0.85rem' }}
                  >
                    <CheckCircle size={15} />
                    <span>Done</span>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state" style={{ padding: '2rem 1rem' }}>
              <p className="empty-state-title">No Pending Tasks For Today</p>
              <p className="empty-state-desc">
                Take an assessment or generate an updated study plan to schedule tasks.
              </p>
              <button onClick={() => navigate('/dashboard/assessment')} className="btn-primary" style={{ fontSize: '0.88rem' }}>
                Start Diagnostic Assessment
              </button>
            </div>
          )}
        </div>

        {/* Topics Needing Attention */}
        <div className="panel" style={{ margin: 0 }}>
          <div className="panel-header">
            <div>
              <h3 className="panel-title">Topics Needing Improvement</h3>
              <p className="panel-subtitle">Detected by diagnostic assessment</p>
            </div>
            <Link to="/dashboard/weak-topics" style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--primary)' }}>
              View All
            </Link>
          </div>

          {weakTopics.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              {weakTopics.map((w, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    background: '#ffffff',
                    border: '1.5px solid var(--border-light)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  <div>
                    <h5 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {w.topic}
                    </h5>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{w.course}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className="badge badge-danger">Mastery: {w.mastery}%</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state" style={{ padding: '2rem 1rem' }}>
              <p className="empty-state-title">No Weak Topics Recorded</p>
              <p className="empty-state-desc">
                Complete your first assessment to discover your learning strengths and areas for improvement.
              </p>
              <button onClick={() => navigate('/dashboard/assessment')} className="btn-secondary" style={{ fontSize: '0.88rem' }}>
                Take Assessment
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
