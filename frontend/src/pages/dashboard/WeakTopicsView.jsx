import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { weakTopicsApi } from '../../services/api';
import { AlertCircle, BrainCircuit, RefreshCw, FileText, HelpCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function WeakTopicsView() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [topics, setTopics] = useState([]);
  const [error, setError] = useState('');

  const fetchWeakTopics = async () => {
    try {
      setLoading(true);
      const data = await weakTopicsApi.getWeakTopics();
      setTopics(data || []);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to load weak topics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeakTopics();
  }, []);

  const handleReanalyze = async () => {
    setAnalyzing(true);
    try {
      await weakTopicsApi.triggerAnalysis();
      await fetchWeakTopics();
    } catch (err) {
      alert(err.message || 'Analysis failed');
    } finally {
      setAnalyzing(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Evaluating topic mastery records...</div>;
  }

  const criticalTopics = topics.filter((t) => t.level === 'HIGH' || t.weaknessScore >= 0.6);
  const moderateTopics = topics.filter((t) => t.level === 'MEDIUM' || (t.weaknessScore >= 0.35 && t.weaknessScore < 0.6));
  const masteredTopics = topics.filter((t) => t.level === 'LOW' || t.weaknessScore < 0.35);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>Weak Topics & Priority Areas</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Machine learning analysis of your diagnostic assessments and quiz response history
          </p>
        </div>

        <button
          onClick={handleReanalyze}
          className="btn-secondary"
          style={{ padding: '9px 18px', gap: '8px' }}
          disabled={analyzing}
        >
          <RefreshCw size={16} className={analyzing ? 'animate-spin' : ''} />
          <span>{analyzing ? 'Recalculating...' : 'Refresh Analysis'}</span>
        </button>
      </div>

      {topics.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Critical Weak Topics */}
          {criticalTopics.length > 0 && (
            <div className="panel" style={{ borderLeft: '5px solid #ef4444', margin: 0 }}>
              <div className="panel-header">
                <div>
                  <h3 className="panel-title" style={{ color: '#b91c1c' }}>
                    Critical Attention Required
                  </h3>
                  <p className="panel-subtitle">Topics with low quiz accuracy and high predicted error probability</p>
                </div>
                <span className="badge badge-danger">{criticalTopics.length} Topics</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {criticalTopics.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '16px 20px',
                      background: 'var(--danger-soft)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid #fecaca',
                    }}
                  >
                    <div>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.3rem' }}>
                        {item.topic}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: '#7f1d1d' }}>
                        Course: {item.course || 'Independent'} · Mastery: {item.mastery}% · Reason: Low response confidence and repeated incorrect submissions
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '0.8rem' }}>
                      <button
                        onClick={() => navigate(`/dashboard/notes?topic=${encodeURIComponent(item.topic)}`)}
                        className="btn-secondary"
                        style={{ padding: '7px 16px', fontSize: '0.85rem' }}
                      >
                        <FileText size={15} />
                        <span>Generate Notes</span>
                      </button>
                      <button
                        onClick={() => navigate(`/dashboard/quiz?topic=${encodeURIComponent(item.topic)}`)}
                        className="btn-primary"
                        style={{ padding: '7px 16px', fontSize: '0.85rem', background: '#dc2626' }}
                      >
                        <HelpCircle size={15} />
                        <span>Practice Quiz</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Moderate Focus Topics */}
          {moderateTopics.length > 0 && (
            <div className="panel" style={{ borderLeft: '5px solid var(--amber)', margin: 0 }}>
              <div className="panel-header">
                <div>
                  <h3 className="panel-title" style={{ color: 'var(--amber-dark)' }}>
                    Needs Improvement
                  </h3>
                  <p className="panel-subtitle">Topics where foundational knowledge is present but practice is needed</p>
                </div>
                <span className="badge badge-warning">{moderateTopics.length} Topics</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {moderateTopics.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '16px 20px',
                      background: '#fffbeb',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid #fed7aa',
                    }}
                  >
                    <div>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.3rem' }}>
                        {item.topic}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: '#9a3412' }}>
                        Course: {item.course || 'Independent'} · Mastery: {item.mastery}% · Recommended: Review key definitions and complete practice quiz
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '0.8rem' }}>
                      <button
                        onClick={() => navigate(`/dashboard/notes?topic=${encodeURIComponent(item.topic)}`)}
                        className="btn-secondary"
                        style={{ padding: '7px 16px', fontSize: '0.85rem' }}
                      >
                        <FileText size={15} />
                        <span>Review Notes</span>
                      </button>
                      <button
                        onClick={() => navigate(`/dashboard/quiz?topic=${encodeURIComponent(item.topic)}`)}
                        className="btn-primary"
                        style={{ padding: '7px 16px', fontSize: '0.85rem' }}
                      >
                        <HelpCircle size={15} />
                        <span>Strengthen Mastery</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Mastered Strong Topics */}
          {masteredTopics.length > 0 && (
            <div className="panel" style={{ borderLeft: '5px solid #10b981', margin: 0 }}>
              <div className="panel-header">
                <div>
                  <h3 className="panel-title" style={{ color: '#047857' }}>
                    Strong Topics & Mastered Concepts
                  </h3>
                  <p className="panel-subtitle">Demonstrated high accuracy and fast recall during assessment</p>
                </div>
                <span className="badge badge-success">{masteredTopics.length} Topics</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
                {masteredTopics.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '14px 18px',
                      background: 'var(--success-soft)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid #a7f3d0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      <h5 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#065f46' }}>{item.topic}</h5>
                      <span style={{ fontSize: '0.8rem', color: '#047857' }}>{item.mastery}% Mastery</span>
                    </div>
                    <CheckCircle2 size={20} color="#10b981" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="panel empty-state">
          <AlertCircle size={46} className="empty-state-icon" />
          <h3 className="empty-state-title">No Weak Topics Identified Yet</h3>
          <p className="empty-state-desc">
            Complete your initial diagnostic assessment or practice quizzes so our machine learning engine can evaluate your mastery.
          </p>
          <button onClick={() => navigate('/dashboard/assessment')} className="btn-primary">
            Start Diagnostic Assessment
          </button>
        </div>
      )}
    </div>
  );
}
