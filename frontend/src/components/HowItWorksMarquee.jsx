import React from 'react';

export default function HowItWorksMarquee() {
  const steps = [
    {
      num: '01',
      title: 'Create Your Account',
      desc: 'Sign up in seconds to initiate your private, isolated personalized study space.',
      bg: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)',
      badgeColor: '#93c5fd',
      borderColor: 'rgba(147, 197, 253, 0.4)',
    },
    {
      num: '02',
      title: 'Set Up Academic Profile',
      desc: 'Define your degree programme, semester, target learning goals, and daily study hours.',
      bg: 'linear-gradient(135deg, #065f46 0%, #047857 100%)',
      badgeColor: '#6ee7b7',
      borderColor: 'rgba(110, 231, 183, 0.4)',
    },
    {
      num: '03',
      title: 'Add Courses & Topics',
      desc: 'Map your semester syllabus, units, and core topics into your academic catalogue.',
      bg: 'linear-gradient(135deg, #581c87 0%, #6b21a8 100%)',
      badgeColor: '#d8b4fe',
      borderColor: 'rgba(216, 180, 254, 0.4)',
    },
    {
      num: '04',
      title: 'Initial Assessment',
      desc: 'Take a diagnostic assessment to establish your genuine baseline understanding.',
      bg: 'linear-gradient(135deg, #0e7490 0%, #0369a1 100%)',
      badgeColor: '#7dd3fc',
      borderColor: 'rgba(125, 211, 252, 0.4)',
    },
    {
      num: '05',
      title: 'Identify Weak Topics',
      desc: 'Machine learning analyzes diagnostic evidence to detect high-priority concept gaps.',
      bg: 'linear-gradient(135deg, #9a3412 0%, #c2410c 100%)',
      badgeColor: '#fed7aa',
      borderColor: 'rgba(254, 215, 170, 0.4)',
    },
    {
      num: '06',
      title: 'Personalized Study Plan',
      desc: 'Receive an optimized daily and weekly timetable prioritizing your weak subjects.',
      bg: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
      badgeColor: '#cbd5e1',
      borderColor: 'rgba(203, 213, 225, 0.4)',
    },
    {
      num: '07',
      title: 'Learn With AI Notes',
      desc: 'Review grounded, structured study notes with explanations, key formulas, and examples.',
      bg: 'linear-gradient(135deg, #831843 0%, #9d174d 100%)',
      badgeColor: '#fbcfe8',
      borderColor: 'rgba(251, 207, 232, 0.4)',
    },
    {
      num: '08',
      title: 'Practice Adaptive Quizzes',
      desc: 'Solve difficulty-calibrated questions that target your weakest concepts first.',
      bg: 'linear-gradient(135deg, #115e59 0%, #0f766e 100%)',
      badgeColor: '#99f6e4',
      borderColor: 'rgba(153, 246, 228, 0.4)',
    },
    {
      num: '09',
      title: 'Track Improvement',
      desc: 'Watch topic mastery grow in real time as your future study plan adapts continuously.',
      bg: 'linear-gradient(135deg, #312e81 0%, #3730a3 100%)',
      badgeColor: '#c7d2fe',
      borderColor: 'rgba(199, 210, 254, 0.4)',
    },
  ];

  // Duplicate list to achieve seamless infinite horizontal marquee
  const duplicated = [...steps, ...steps];

  return (
    <section
      id="how-it-works"
      style={{
        padding: '5.5rem 0',
        background: 'linear-gradient(145deg, #0a1526 0%, #0f233d 50%, #081220 100%)',
        borderTop: '1px solid rgba(56, 189, 248, 0.15)',
        borderBottom: '1px solid rgba(56, 189, 248, 0.15)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto 2.5rem auto',
          padding: '0 2rem',
          textAlign: 'center',
        }}
      >
        <h2 className="section-title" style={{ color: '#ffffff', marginTop: '0.5rem' }}>
          From Baseline Diagnostic to Academic Mastery
        </h2>
        <p className="section-desc" style={{ color: '#94a3b8' }}>
          Hover over any card to pause and read. Learnova AI guides you through an intentional,
          evidence-backed learning loop designed around your real performance.
        </p>
      </div>

      <div className="marquee-container">
        {/* Marquee Track moving Right to Left */}
        <div className="marquee-track marquee-right-to-left">
          {duplicated.map((item, index) => (
            <div
              key={index}
              className="marquee-card"
              style={{
                background: item.bg,
                border: `1.5px solid ${item.borderColor}`,
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
              }}
            >
              <span className="marquee-step" style={{ color: item.badgeColor }}>
                STEP {item.num}
              </span>
              <h4 className="marquee-title" style={{ color: '#ffffff' }}>
                {item.title}
              </h4>
              <p className="marquee-text" style={{ color: '#e2e8f0' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
