import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { coursesApi, quizApi, weakTopicsApi } from '../../services/api';
import { ClipboardCheck, CheckCircle2, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';

export default function DiagnosticAssessmentView() {
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [loading, setLoading] = useState(false);
  const [quizState, setQuizState] = useState(null); // { id, topic, questions }
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [results, setResults] = useState(null);

  useEffect(() => {
    coursesApi.getCourses().then((data) => {
      setCourses(data || []);
      if (data && data.length > 0) {
        setSelectedCourse(data[0].id);
      }
    });
  }, []);

  const handleStartDiagnostic = async () => {
    setLoading(true);
    try {
      const activeCourse = courses.find((c) => String(c.id) === String(selectedCourse));
      const topicName = activeCourse ? activeCourse.name : 'Computer Science Foundations';
      const quiz = await quizApi.generateQuiz({
        topic: topicName,
        difficulty: 'MEDIUM',
        count: 5,
      });

      setQuizState(quiz);
      setCurrentIndex(0);
      setSelectedAnswers({});
      setResults(null);
    } catch (err) {
      alert(err.message || 'Failed to start diagnostic assessment.');
    } finally {
      setLoading(false);
    }
  };

  const handleOptionSelect = (option) => {
    const qId = quizState.questions[currentIndex].id;
    setSelectedAnswers({
      ...selectedAnswers,
      [qId]: option,
    });
  };

  const handleSubmit = async () => {
    const answersList = quizState.questions.map((q) => ({
      questionId: q.id,
      answer: selectedAnswers[q.id] || '',
    }));

    setSubmitting(true);
    try {
      const res = await quizApi.submitQuiz(quizState.id, answersList);
      setResults(res);

      // Trigger weak topic re-analysis
      await weakTopicsApi.triggerAnalysis().catch(() => {});
    } catch (err) {
      alert(err.message || 'Failed to submit assessment');
    } finally {
      setSubmitting(false);
    }
  };

  if (results) {
    return (
      <div style={{ maxWidth: '820px', margin: '0 auto' }}>
        <div className="panel" style={{ padding: '2.5rem', textAlign: 'center' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: results.accuracy >= 60 ? 'var(--success-soft)' : 'var(--amber-soft)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.2rem auto',
              color: results.accuracy >= 60 ? 'var(--success)' : 'var(--amber-dark)',
            }}
          >
            <CheckCircle2 size={36} />
          </div>

          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
            Diagnostic Assessment Complete!
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '2rem' }}>
            Your baseline understanding has been evaluated and fed into the weak-topic analysis engine.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.2rem',
              background: 'var(--bg-cream)',
              borderRadius: 'var(--radius-md)',
              padding: '1.6rem',
              marginBottom: '2.5rem',
            }}
          >
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>SCORE</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {results.correctAnswers} / {results.totalQuestions}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>ACCURACY</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary)' }}>
                {results.accuracy}%
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>STATUS</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.4rem' }}>
                {results.summary || 'Completed'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.2rem' }}>
            <button
              onClick={() => navigate('/dashboard/weak-topics')}
              className="btn-primary"
              style={{ padding: '12px 28px' }}
            >
              <span>View Weak Topics Analysis</span>
              <ArrowRight size={17} />
            </button>
            <button
              onClick={() => navigate('/dashboard/study-plan')}
              className="btn-secondary"
              style={{ padding: '12px 24px' }}
            >
              <span>View Updated Study Plan</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (quizState) {
    const q = quizState.questions[currentIndex];
    const totalQ = quizState.questions.length;
    const isSelected = selectedAnswers[q.id];

    return (
      <div style={{ maxWidth: '820px', margin: '0 auto' }}>
        <div className="panel" style={{ padding: '2.5rem' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.8rem' }}>
            <div>
              <span className="badge badge-primary" style={{ marginBottom: '0.4rem' }}>
                DIAGNOSTIC ASSESSMENT · {quizState.topic}
              </span>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Question {currentIndex + 1} of {totalQ}
              </h3>
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)' }}>
              Answered: {Object.keys(selectedAnswers).length} / {totalQ}
            </div>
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

          {/* Question Prompt */}
          <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.5, marginBottom: '2rem' }}>
            {q.prompt}
          </div>

          {/* Answer Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', marginBottom: '2.5rem' }}>
            {q.options.map((opt, i) => {
              const selected = isSelected === opt;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleOptionSelect(opt)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '14px 18px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1.5px solid',
                    borderColor: selected ? 'var(--primary)' : 'var(--border-light)',
                    background: selected ? 'var(--primary-soft)' : '#ffffff',
                    color: selected ? 'var(--primary)' : 'var(--text-primary)',
                    fontWeight: selected ? 700 : 500,
                    textAlign: 'left',
                    transition: 'var(--transition)',
                    cursor: 'pointer',
                  }}
                >
                  <span
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      border: '1.5px solid',
                      borderColor: selected ? 'var(--primary)' : '#cbd5e1',
                      background: selected ? 'var(--primary)' : '#ffffff',
                      color: selected ? '#ffffff' : 'var(--text-secondary)',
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

          {/* Nav buttons */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="btn-secondary"
              style={{ opacity: currentIndex === 0 ? 0.4 : 1 }}
            >
              Previous Question
            </button>

            {currentIndex < totalQ - 1 ? (
              <button
                onClick={() => setCurrentIndex((prev) => prev + 1)}
                className="btn-primary"
              >
                <span>Next Question</span>
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="btn-primary"
                style={{ background: '#10b981' }}
                disabled={submitting}
              >
                <span>{submitting ? 'Submitting...' : 'Submit Diagnostic Answers'}</span>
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
            <h2 className="panel-title">Initial Diagnostic Assessment</h2>
            <p className="panel-subtitle">Establish your genuine baseline knowledge across course topics</p>
          </div>
          <ClipboardCheck size={28} color="var(--primary)" />
        </div>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.6, marginBottom: '2rem' }}>
          Learnova AI uses genuine diagnostic assessments rather than guessing your strengths and weaknesses.
          Select your course and complete this short 5-question baseline quiz. Your results will directly calibrate
          your weak-topic detection and generate your personalized study timetable.
        </p>

        <div className="form-group" style={{ marginBottom: '2rem' }}>
          <label className="form-label">Select Course for Diagnostic Assessment</label>
          <select
            className="form-select"
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
          >
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.code} – {c.name}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleStartDiagnostic}
          className="btn-primary"
          style={{ width: '100%', padding: '14px', fontSize: '1rem', gap: '8px' }}
          disabled={loading}
        >
          <Sparkles size={18} />
          <span>{loading ? 'Preparing Questions...' : 'Start Diagnostic Assessment'}</span>
        </button>
      </div>
    </div>
  );
}
