import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="navbar">
      <div className="brand" onClick={() => scrollTo('hero')}>
        <img
          src="/logo.png"
          alt="Learnova AI Logo"
          style={{
            width: '44px',
            height: '44px',
            objectFit: 'contain',
          }}
        />
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', lineHeight: 1.1 }}>
            <span style={{ color: 'var(--primary-dark)', fontWeight: 800 }}>Learnova</span>
            <span className="brand-ai" style={{ color: 'var(--accent-cyan)', fontWeight: 800 }}>AI</span>
          </div>
          <span className="brand-tagline">Study Smarter · Learn Better · Achieve More</span>
        </div>
      </div>

      <nav className="nav-links">
        <button className="nav-link" onClick={() => scrollTo('hero')}>Home</button>
        <button className="nav-link" onClick={() => scrollTo('features')}>Features</button>
        <button className="nav-link" onClick={() => scrollTo('how-it-works')}>How It Works</button>
        <button className="nav-link" onClick={() => scrollTo('about')}>About Us</button>
      </nav>

      <div className="nav-actions">
        <button
          onClick={() => navigate('/login')}
          className="btn-secondary"
          style={{ padding: '8px 18px', fontSize: '0.9rem' }}
        >
          Sign In
        </button>
        <button
          onClick={() => navigate('/register')}
          className="btn-primary"
          style={{ padding: '8px 20px', fontSize: '0.9rem' }}
        >
          <span>Get Started</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </header>
  );
}
