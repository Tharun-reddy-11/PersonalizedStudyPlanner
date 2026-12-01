import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Target, BrainCircuit, BookOpen, CheckCircle } from 'lucide-react';

export default function VideoHero() {
  const navigate = useNavigate();

  const handleExplore = () => {
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      {/* Motion Background Image */}
      <div className="hero-motion-bg-wrap">
        <img
          src="/images/landing_hero_bg.png"
          alt="Learnova AI Intelligent Study Planning"
          className="hero-motion-bg"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
      </div>

      {/* Reduced Bottom White Blur Overlay */}
      <div className="hero-overlay" />

      <div className="hero-content">
        {/* Headline with 3 Distinct Professional Colors */}
        <h1 className="hero-title" style={{ marginBottom: '1.4rem' }}>
          <span style={{ color: '#ffffff', display: 'inline-block', marginRight: '12px' }}>
            Study Smarter.
          </span>
          <span style={{ color: '#38bdf8', display: 'inline-block' }}>
            Learn Better.
          </span>
          <br />
          <span style={{ color: '#fbbf24', display: 'inline-block', marginTop: '6px' }}>
            Achieve More.
          </span>
        </h1>

        <p className="hero-subtitle">
          An intelligent personalized study planner that understands your learning patterns,
          identifies your weak areas, and creates adaptive study plans, notes, and quizzes
          to help you achieve your academic goals.
        </p>

        <div className="hero-cta">
          <button
            onClick={() => navigate('/register')}
            className="btn-primary"
            style={{ padding: '14px 34px', fontSize: '1.05rem', gap: '10px' }}
          >
            <span>Get Started Free</span>
            <ArrowRight size={18} />
          </button>

          <button
            onClick={handleExplore}
            className="btn-secondary"
            style={{
              padding: '13px 28px',
              fontSize: '1rem',
              background: 'rgba(255, 255, 255, 0.95)',
            }}
          >
            Explore How It Works
          </button>
        </div>

        {/* Small Highlights Pills */}
        <div className="hero-pills">
          <div className="hero-pill">
            <Target size={15} color="#38bdf8" />
            <span>Personalized Study Plans</span>
          </div>
          <div className="hero-pill">
            <BrainCircuit size={15} color="#38bdf8" />
            <span>Intelligent Weak Topic Detection</span>
          </div>
          <div className="hero-pill">
            <BookOpen size={15} color="#38bdf8" />
            <span>AI-Generated Notes</span>
          </div>
          <div className="hero-pill">
            <CheckCircle size={15} color="#38bdf8" />
            <span>Adaptive Practice Quizzes</span>
          </div>
        </div>
      </div>
    </section>
  );
}
