import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { quizApi } from '../../services/api';
import { History, Award, CheckCircle2, ChevronRight, HelpCircle } from 'lucide-react';

export default function QuizHistoryView() {
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const data = await quizApi.getHistory();
      setHistory(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading assessment history...</div>;
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>Quiz & Assessment History</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Complete archive of your diagnostic tests and adaptive practice attempts
          </p>
        </div>

        <button onClick={() => navigate('/dashboard/quiz')} className="btn-primary" style={{ padding: '9px 20px' }}>
          <span>Take New Quiz</span>
        </button>
      </div>

      {history.length > 0 ? (
        <div className="panel" style={{ padding: '1rem', overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1.5px solid var(--border-light)', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                <th style={{ padding: '12px 16px' }}>Date</th>
                <th style={{ padding: '12px 16px' }}>Topic & Course</th>
                <th style={{ padding: '12px 16px' }}>Difficulty</th>
                <th style={{ padding: '12px 16px' }}>Score</th>
                <th style={{ padding: '12px 16px' }}>Accuracy</th>
                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item) => (
                <tr
                  key={item.id}
                  style={{
                    borderBottom: '1px solid var(--border-light)',
                    fontSize: '0.92rem',
                    transition: 'var(--transition)',
                  }}
                >
                  <td style={{ padding: '14px 16px', color: 'var(--text-secondary)' }}>
                    {item.date || 'Recent'}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{item.topic}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.course || 'Adaptive Quiz'}</div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <span className="badge badge-warning">{item.difficulty || 'MEDIUM'}</span>
                  </td>
                  <td style={{ padding: '14px 16px', fontWeight: 600 }}>
                    {item.correctAnswers} / {item.totalQuestions}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <span
                      style={{
                        fontWeight: 800,
                        color: (item.accuracy || 0) >= 60 ? 'var(--success)' : '#ef4444',
                      }}
                    >
                      {item.accuracy || 0}%
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                    <button
                      onClick={() => navigate(`/dashboard/quiz?topic=${encodeURIComponent(item.topic)}`)}
                      className="btn-secondary"
                      style={{ padding: '6px 14px', fontSize: '0.82rem' }}
                    >
                      <span>Retake Quiz</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="panel empty-state">
          <History size={48} className="empty-state-icon" />
          <h3 className="empty-state-title">No Quiz Submissions Found</h3>
          <p className="empty-state-desc">
            Complete your first diagnostic test or adaptive practice quiz to build your longitudinal performance history.
          </p>
          <button onClick={() => navigate('/dashboard/quiz')} className="btn-primary">
            Start First Quiz
          </button>
        </div>
      )}
    </div>
  );
}
