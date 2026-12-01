import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function Footer() {
  const navigate = useNavigate();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      style={{
        background: 'linear-gradient(180deg, #0b1727 0%, #070d18 100%)',
        borderTop: '1px solid rgba(56, 189, 248, 0.2)',
        padding: '4.5rem 2rem 2.8rem 2rem',
        color: '#f8fafc',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '2.5rem',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '0.6rem' }}>
            <img
              src="/logo.png"
              alt="Learnova AI Logo"
              style={{ width: '42px', height: '42px', objectFit: 'contain' }}
            />
            <span style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}>
              Learnova <span style={{ color: '#38bdf8' }}>AI</span>
            </span>
          </div>
          <p style={{ color: '#94a3b8', fontSize: '0.92rem', maxWidth: '420px', lineHeight: 1.6 }}>
            Study Smarter. Learn Better. Achieve More. An intelligent educational system generating adaptive study plans, grounded notes, and practice quizzes.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => scrollTo('hero')}
            style={{
              color: '#cbd5e1',
              fontWeight: 600,
              fontSize: '0.94rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.target.style.color = '#38bdf8')}
            onMouseLeave={(e) => (e.target.style.color = '#cbd5e1')}
          >
            Home
          </button>
          <button
            onClick={() => scrollTo('features')}
            style={{
              color: '#cbd5e1',
              fontWeight: 600,
              fontSize: '0.94rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.target.style.color = '#38bdf8')}
            onMouseLeave={(e) => (e.target.style.color = '#cbd5e1')}
          >
            Features
          </button>
          <button
            onClick={() => scrollTo('how-it-works')}
            style={{
              color: '#cbd5e1',
              fontWeight: 600,
              fontSize: '0.94rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.target.style.color = '#38bdf8')}
            onMouseLeave={(e) => (e.target.style.color = '#cbd5e1')}
          >
            How It Works
          </button>
          <button
            onClick={() => scrollTo('about')}
            style={{
              color: '#cbd5e1',
              fontWeight: 600,
              fontSize: '0.94rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.target.style.color = '#38bdf8')}
            onMouseLeave={(e) => (e.target.style.color = '#cbd5e1')}
          >
            About Us
          </button>
          <button
            onClick={() => navigate('/login')}
            style={{
              color: '#cbd5e1',
              fontWeight: 600,
              fontSize: '0.94rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.target.style.color = '#38bdf8')}
            onMouseLeave={(e) => (e.target.style.color = '#cbd5e1')}
          >
            Sign In
          </button>
          <button
            onClick={() => navigate('/register')}
            style={{
              color: '#0f172a',
              background: '#38bdf8',
              fontWeight: 700,
              fontSize: '0.92rem',
              padding: '9px 20px',
              borderRadius: '9999px',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 4px 14px rgba(56, 189, 248, 0.35)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => (e.target.style.background = '#7dd3fc')}
            onMouseLeave={(e) => (e.target.style.background = '#38bdf8')}
          >
            <span>Get Started</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      <div
        style={{
          maxWidth: '1240px',
          margin: '2.5rem auto 0 auto',
          paddingTop: '1.8rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.86rem',
          color: '#64748b',
        }}
      >
        <div>
          © 2026 Learnova AI – Your Personalized Learning Companion. All rights reserved.
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <span>Higher Education Excellence</span>
          <span>•</span>
          <span>Adaptive Evidence-Based Learning</span>
        </div>
      </div>
    </footer>
  );
}
