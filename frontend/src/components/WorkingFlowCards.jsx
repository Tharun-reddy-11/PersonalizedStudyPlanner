import React from 'react';

export default function WorkingFlowCards() {
  const cards = [
    {
      step: 'Capability 01',
      title: 'Intelligent Weak Topic Detection',
      desc: 'Machine learning models analyze your diagnostic assessments, quiz attempts, and time spent to surface high-priority focus areas.',
      image: '/cards/feature_1.png',
    },
    {
      step: 'Capability 02',
      title: 'Personalized Study Planning',
      desc: 'Adaptive scheduling generates daily and weekly study timetables tailored to your available study hours, course syllabus, and upcoming exams.',
      image: '/cards/feature_2.png',
    },
    {
      step: 'Capability 03',
      title: 'AI-Generated Study Notes',
      desc: 'RAG-grounded summaries, core concept breakdowns, definitions, and step-by-step examples tailored specifically to strengthen your weak concepts.',
      image: '/cards/feature_3.png',
    },
    {
      step: 'Capability 04',
      title: 'Adaptive Quiz Generation',
      desc: 'Dynamic practice questions that automatically calibrate to your current mastery level, testing critical topics with immediate feedback.',
      image: '/cards/feature_4.png',
    },
    {
      step: 'Capability 05',
      title: 'Smart Performance Analysis',
      desc: 'Visual learning analytics track your topic mastery, study duration rhythm, and quiz accuracy over time without technical jargon.',
      image: '/cards/feature_5.png',
    },
    {
      step: 'Capability 06',
      title: 'Continuous Learning Improvement',
      desc: 'Every quiz submission recalculates topic mastery and dynamically reshapes future study recommendations to maximize retention.',
      image: '/cards/feature_6.png',
    },
  ];

  return (
    <section id="features" className="workflow-section">
      <div className="section-head">
        <span className="section-tag">ENGINEERED FOR ACADEMIC MASTERY</span>
        <h2 className="section-title">Intelligent Capabilities That Adapt To You</h2>
        <p className="section-desc">
          Learnova AI replaces one-size-fits-all schedules with an evidence-driven learning loop
          that pinpoints knowledge gaps and schedules focused study sessions.
        </p>
      </div>

      <div className="workflow-grid">
        {cards.map((card, idx) => (
          <div key={idx} className="workflow-card" tabIndex={0}>
            <img
              src={card.image}
              alt={card.title}
              className="workflow-card-bg"
              onError={(e) => {
                // If specific feature image still downloading, fallback gracefully
                e.target.src = '/cards/feature_1.png';
              }}
            />
            <div className="workflow-card-overlay" />
            <div className="workflow-card-content">
              <span className="workflow-card-step">{card.step}</span>
              <h3 className="workflow-card-title">{card.title}</h3>
              <p className="workflow-card-desc">{card.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
