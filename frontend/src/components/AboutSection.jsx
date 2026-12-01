import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, BrainCircuit, Target } from 'lucide-react';

export default function AboutSection() {
  const navigate = useNavigate();

  return (
    <section id="about" style={{ padding: '6.5rem 2rem', maxWidth: '1240px', margin: '0 auto' }}>
      <div
        style={{
          background: 'linear-gradient(145deg, #ffffff 0%, #f0f7ff 50%, #e6f0fa 100%)',
          border: '1.5px solid #bfdbfe',
          borderRadius: 'var(--radius-lg)',
          padding: '3.5rem 2.8rem',
          boxShadow: '0 12px 36px rgba(29, 78, 216, 0.08)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '3.5rem',
          alignItems: 'center',
        }}
      >
        <div>
          <span
            className="section-tag"
            style={{
              background: 'rgba(29, 78, 216, 0.1)',
              color: 'var(--primary)',
              padding: '4px 12px',
              borderRadius: '9999px',
            }}
          >
            RESEARCH MOTIVATION & OBJECTIVES
          </span>
          <h2 className="section-title" style={{ fontSize: '2.1rem', marginBottom: '1.1rem', marginTop: '0.6rem' }}>
            Personalized Learning Grounded In Evidence, Not Generic Schedules
          </h2>
          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '1rem',
              lineHeight: 1.65,
              marginBottom: '1.6rem',
            }}
          >
            Traditional higher education often imposes uniform study timetables on all students,
            disregarding differences in baseline mastery, learning velocity, and conceptual hurdles.
            Learnova AI was created to solve this disparity by identifying individual knowledge gaps
            through diagnostic assessments and dynamic knowledge tracing.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem', marginBottom: '2.2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <CheckCircle2 size={20} color="#1d4ed8" />
              <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                Identifies weak topics objectively using quiz accuracy, attempt patterns, and error history
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <CheckCircle2 size={20} color="#1d4ed8" />
              <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                Allocates study hours dynamically, dedicating more time to weak areas and less to mastered concepts
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <CheckCircle2 size={20} color="#1d4ed8" />
              <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                Generates syllabus-grounded notes via RAG and adaptive quizzes that continuously update mastery
              </span>
            </div>
          </div>

          <button
            onClick={() => navigate('/register')}
            className="btn-primary"
            style={{ padding: '13px 30px', fontSize: '1rem' }}
          >
            Start Your Personalized Journey
          </button>
        </div>

        {/* Highlight Cards with Rich Distinct Colors */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.2rem',
          }}
        >
          {/* Card 1: Royal Blue Accent */}
          <div
            style={{
              background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
              border: '1.5px solid #bfdbfe',
              borderRadius: 'var(--radius-md)',
              padding: '1.6rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1.2rem',
              boxShadow: '0 4px 12px rgba(29, 78, 216, 0.06)',
            }}
          >
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                background: '#1d4ed8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                flexShrink: 0,
                boxShadow: '0 4px 10px rgba(29, 78, 216, 0.3)',
              }}
            >
              <Target size={26} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1e3a8a' }}>
                Targeted Time Allocation
              </h4>
              <p style={{ fontSize: '0.88rem', color: '#334155', marginTop: '2px' }}>
                Eliminate wasteful re-reading of already-mastered concepts and focus energy where gains are highest.
              </p>
            </div>
          </div>

          {/* Card 2: Emerald Green Accent */}
          <div
            style={{
              background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
              border: '1.5px solid #bbf7d0',
              borderRadius: 'var(--radius-md)',
              padding: '1.6rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1.2rem',
              boxShadow: '0 4px 12px rgba(16, 185, 129, 0.06)',
            }}
          >
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                background: '#059669',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                flexShrink: 0,
                boxShadow: '0 4px 10px rgba(5, 150, 105, 0.3)',
              }}
            >
              <BrainCircuit size={26} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#065f46' }}>
                Adaptive Knowledge Tracing
              </h4>
              <p style={{ fontSize: '0.88rem', color: '#334155', marginTop: '2px' }}>
                Our backend algorithms update your topic mastery curve after each quiz attempt in real time.
              </p>
            </div>
          </div>

          {/* Card 3: Amber Gold Accent */}
          <div
            style={{
              background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
              border: '1.5px solid #fde68a',
              borderRadius: 'var(--radius-md)',
              padding: '1.6rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1.2rem',
              boxShadow: '0 4px 12px rgba(245, 158, 11, 0.06)',
            }}
          >
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                background: '#d97706',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                flexShrink: 0,
                boxShadow: '0 4px 10px rgba(217, 119, 6, 0.3)',
              }}
            >
              <ShieldCheck size={26} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#92400e' }}>
                Private & Secure Academic Record
              </h4>
              <p style={{ fontSize: '0.88rem', color: '#334155', marginTop: '2px' }}>
                Your study performance, diagnostic scores, and personal profile are fully isolated in MySQL.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
