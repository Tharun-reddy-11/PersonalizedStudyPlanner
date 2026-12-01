import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { coursesApi, quizApi, weakTopicsApi } from '../../services/api';
import { HelpCircle, CheckCircle2, XCircle, ArrowRight, RotateCcw, AlertTriangle, Sparkles } from 'lucide-react';

export default function AdaptiveQuizView() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [topic, setTopic] = useState(searchParams.get('topic') || 'Search Algorithms');
  const [difficulty, setDifficulty] = useState('MEDIUM');
  const [questionCount, setQuestionCount] = useState(5);

  const [quizState, setQuizState] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    coursesApi.getCourses().then((data) => {
      setCourses(data || []);
      const urlTopic = searchParams.get('topic');
      if (urlTopic) {
        setTopic(urlTopic);
      }
    });
  }, [searchParams]);

  const handleStartQuiz = async () => {
    setLoading(true);
    setResult(null);
    setAnswers({});
    try {
      const data = await quizApi.generateQuiz({
        topic: topic.trim(),
        difficulty,
        questionCount: parseInt(questionCount) || 5,
      });
      setQuizState(data);
      setCurrentIndex(0);
    } catch (err) {
      alert(err.message || 'Failed to generate quiz');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (opt) => {
    const q = quizState.questions[currentIndex];
    setAnswers({
      ...answers,
      [q.id]: opt,
    });
  };

  const handleSubmitQuiz = async () => {
    setSubmitting(true);
    try {
      const answersPayload = quizState.questions.map((q) => ({
        questionId: q.id,
        answer: answers[q.id] || '',
      }));

      const res = await quizApi.submitQuiz(quizState.id, answersPayload);
      setResult(res);

      // Trigger automatic topic mastery update
      await weakTopicsApi.triggerAnalysis().catch(() => {});
    } catch (err) {
      alert(err.message || 'Failed to submit quiz');
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div style={{ maxWidth: '820px', margin: '0 auto' }}>
        <div className="panel" style={{ padding: '2.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: result.accuracy >= 60 ? 'var(--success-soft)' : 'var(--danger-soft)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem auto',
                color: result.accuracy >= 60 ? 'var(--success)' : 'var(--danger)',
              }}
            >
              {result.accuracy >= 60 ? <CheckCircle2 size={36} /> : <AlertTriangle size={36} />}
            </div>

            <h2 style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.3rem' }}>
              Quiz Results & Performance Review
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{result.summary}</p>
          </div>

          {/* Score Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.2rem',
              background: 'var(--bg-cream)',
              borderRadius: 'var(--radius-md)',
              padding: '1.6rem',
              marginBottom: '2.5rem',
              textAlign: 'center',
            }}
          >
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>SCORE</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {result.correctAnswers} / {result.totalQuestions}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>ACCURACY</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary)' }}>
                {result.accuracy}%
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>TOPIC MASTERY</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#10b981', marginTop: '0.4rem' }}>
                UPDATED
              </div>
            </div>
          </div>

          {/* Feedback & Explanations */}
          {result.feedback && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Detailed Question Breakdown
              </h4>
              {result.feedback.map((f, i) => (
                <div
                  key={i}
                  style={{
                    padding: '14px 18px',
                    borderRadius: 'var(--radius-sm)',
                    background: f.correct ? 'var(--success-soft)' : 'var(--danger-soft)',
                    border: `1px solid ${f.correct ? '#a7f3d0' : '#fecaca'}`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.4rem' }}>
                    {f.correct ? <CheckCircle2 size={18} color="#10b981" /> : <XCircle size={18} color="#ef4444" />}
                    <span style={{ fontWeight: 700, fontSize: '0.92rem', color: f.correct ? '#065f46' : '#991b1b' }}>
                      Question {i + 1}: {f.correct ? 'Correct' : 'Needs Review'}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>Explanation:</strong> {f.explanation}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <button
              onClick={() => {
                setResult(null);
                setQuizState(null);
              }}
              className="btn-secondary"
              style={{ padding: '10px 22px' }}
            >
              <RotateCcw size={16} />
              <span>Take Another Quiz</span>
            </button>
            <button
              onClick={() => navigate('/dashboard/weak-topics')}
              className="btn-primary"
              style={{ padding: '10px 24px' }}
            >
              <span>View Weak Topics</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (quizState) {
    const q = quizState.questions[currentIndex];
    const totalQ = quizState.questions.length;
    const selected = answers[q.id];

    return (
      <div style={{ maxWidth: '820px', margin: '0 auto' }}>
        <div className="panel" style={{ padding: '2.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <span className="badge badge-primary" style={{ marginBottom: '0.3rem' }}>
                ADAPTIVE PRACTICE · {quizState.topic}
              </span>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Question {currentIndex + 1} of {totalQ}
              </h3>
            </div>
            <span className="badge badge-warning">Difficulty: {difficulty}</span>
          </div>

          {/* Progress bar */}
          <div style={{ width: '100%', height: '6px', background: '#e2e8f0', borderRadius: '3px', marginBottom: '2rem', overflow: 'hidden' }}>
            <div
              style={{
                width: `${((currentIndex + 1) / totalQ) * 100}%`,
                height: '100%',
                background: 'var(--primary)',
                transition: 'width 0.3s ease',
              }}
            />
          </div>

          <div style={{ fontSize: '1.18rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.5, marginBottom: '2rem' }}>
            {q.prompt}
          </div>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', marginBottom: '2.5rem' }}>
            {q.options.map((opt, i) => {
              const isOptionSelected = selected === opt;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSelectOption(opt)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '14px 18px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1.5px solid',
                    borderColor: isOptionSelected ? 'var(--primary)' : 'var(--border-light)',
                    background: isOptionSelected ? 'var(--primary-soft)' : '#ffffff',
                    color: isOptionSelected ? 'var(--primary)' : 'var(--text-primary)',
                    fontWeight: isOptionSelected ? 700 : 500,
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  <span
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      border: '1.5px solid',
                      borderColor: isOptionSelected ? 'var(--primary)' : '#cbd5e1',
                      background: isOptionSelected ? 'var(--primary)' : '#ffffff',
                      color: isOptionSelected ? '#ffffff' : 'var(--text-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span style={{ fontSize: '0.95rem' }}>{opt}</span>
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button
              onClick={() => setCurrentIndex((p) => Math.max(0, p - 1))}
              disabled={currentIndex === 0}
              className="btn-secondary"
              style={{ opacity: currentIndex === 0 ? 0.4 : 1 }}
            >
              Previous
            </button>

            {currentIndex < totalQ - 1 ? (
              <button onClick={() => setCurrentIndex((p) => p + 1)} className="btn-primary">
                <span>Next</span>
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleSubmitQuiz}
                className="btn-primary"
                style={{ background: '#10b981' }}
                disabled={submitting}
              >
                <span>{submitting ? 'Submitting...' : 'Submit Answers'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '820px', margin: '0 auto' }}>
      <div className="panel" style={{ padding: '2.5rem' }}>
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Adaptive Practice Quiz</h2>
            <p className="panel-subtitle">Calibrated questions that adapt to your topic mastery curve</p>
          </div>
          <HelpCircle size={28} color="var(--primary)" />
        </div>

        <div className="form-group">
          <label className="form-label">Syllabus Topic to Test</label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g. Search Algorithms, Stacks and Queues, Linear Regression"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Difficulty Level</label>
            <select
              className="form-select"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option value="EASY">Easy</option>
              <option value="MEDIUM">Medium (Recommended)</option>
              <option value="HARD">Hard</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Number of Questions</label>
            <select
              className="form-select"
              value={questionCount}
              onChange={(e) => setQuestionCount(e.target.value)}
            >
              <option value={3}>3 Questions (Quick check)</option>
              <option value={5}>5 Questions (Standard)</option>
              <option value={10}>10 Questions (Deep practice)</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleStartQuiz}
          className="btn-primary"
          style={{ width: '100%', padding: '13px', fontSize: '1rem', marginTop: '1rem', gap: '8px' }}
          disabled={loading || !topic.trim()}
        >
          <Sparkles size={17} />
          <span>{loading ? 'Synthesizing Adaptive Quiz...' : 'Start Practice Quiz'}</span>
        </button>
      </div>
    </div>
  );
}
