import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { studyPlanApi } from '../../services/api';
import { Calendar, CheckCircle2, Clock, RotateCcw, FileText, HelpCircle, Sparkles, ChevronRight } from 'lucide-react';

export default function StudyPlanView() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [filter, setFilter] = useState('ALL'); // ALL, PENDING, COMPLETED

  const fetchPlan = async () => {
    try {
      setLoading(true);
      const res = await studyPlanApi.getPlan();
      setTasks(res.tasks || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlan();
  }, []);

  const handleGeneratePlan = async () => {
    setGenerating(true);
    try {
      const res = await studyPlanApi.generatePlan();
      setTasks(res.tasks || []);
    } catch (err) {
      alert(err.message || 'Failed to generate study plan');
    } finally {
      setGenerating(false);
    }
  };

  const handleComplete = async (taskId) => {
    try {
      await studyPlanApi.completeTask(taskId);
      fetchPlan();
    } catch (err) {
      alert(err.message || 'Could not complete task');
    }
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'PENDING') return t.status === 'PENDING';
    if (filter === 'COMPLETED') return t.status === 'COMPLETED';
    return true;
  });

  if (loading) {
    return <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading personalized study schedule...</div>;
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>Personalized Study Plan</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Adaptive daily & weekly timetable calibrated to your weak topics, daily study hours, and exam date
          </p>
        </div>

        <button
          onClick={handleGeneratePlan}
          className="btn-primary"
          style={{ padding: '10px 22px', gap: '8px' }}
          disabled={generating}
        >
          <Sparkles size={17} />
          <span>{generating ? 'Optimizing Schedule...' : 'Regenerate Adaptive Plan'}</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.8rem' }}>
        {['ALL', 'PENDING', 'COMPLETED'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '8px 18px',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.88rem',
              fontWeight: 600,
              border: '1.5px solid',
              borderColor: filter === f ? 'var(--primary)' : 'var(--border-light)',
              background: filter === f ? 'var(--primary-soft)' : '#ffffff',
              color: filter === f ? 'var(--primary)' : 'var(--text-secondary)',
            }}
          >
            {f === 'ALL' ? 'All Scheduled Tasks' : f === 'PENDING' ? 'Pending Tasks' : 'Completed Sessions'}
          </button>
        ))}
      </div>

      {filteredTasks.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className="panel"
              style={{
                margin: 0,
                padding: '1.4rem 1.8rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: task.status === 'COMPLETED' ? 'var(--bg-cream)' : '#ffffff',
                borderLeft: task.status === 'COMPLETED' ? '5px solid #10b981' : '5px solid var(--primary)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.4rem' }}>
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: 'var(--radius-sm)',
                    background: task.status === 'COMPLETED' ? 'var(--success-soft)' : 'var(--primary-soft)',
                    color: task.status === 'COMPLETED' ? 'var(--success)' : 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {task.status === 'COMPLETED' ? <CheckCircle2 size={24} /> : <Clock size={24} />}
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.2rem' }}>
                    <span className="badge badge-primary">{task.dayLabel || task.date}</span>
                    <span className="badge badge-warning">{task.type || 'FOCUSED_SESSION'}</span>
                  </div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                    {task.title}
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Topic: <strong>{task.topic}</strong> · Recommended Duration: {task.minutes} minutes
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <button
                  onClick={() => navigate(`/dashboard/notes?topic=${encodeURIComponent(task.topic)}`)}
                  className="btn-secondary"
                  style={{ padding: '7px 14px', fontSize: '0.85rem' }}
                >
                  <FileText size={15} />
                  <span>Notes</span>
                </button>

                <button
                  onClick={() => navigate(`/dashboard/quiz?topic=${encodeURIComponent(task.topic)}`)}
                  className="btn-secondary"
                  style={{ padding: '7px 14px', fontSize: '0.85rem' }}
                >
                  <HelpCircle size={15} />
                  <span>Quiz</span>
                </button>

                {task.status === 'PENDING' && (
                  <button
                    onClick={() => handleComplete(task.id)}
                    className="btn-primary"
                    style={{ padding: '7px 16px', fontSize: '0.85rem', background: '#10b981' }}
                  >
                    <CheckCircle2 size={15} />
                    <span>Mark Completed</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="panel empty-state">
          <Calendar size={48} className="empty-state-icon" />
          <h3 className="empty-state-title">No Study Tasks Found</h3>
          <p className="empty-state-desc">
            Generate an evidence-based study plan. Learnova AI will schedule study sessions prioritizing your detected weak topics.
          </p>
          <button onClick={handleGeneratePlan} className="btn-primary" disabled={generating}>
            <Sparkles size={17} />
            <span>Generate First Study Plan</span>
          </button>
        </div>
      )}
    </div>
  );
}
