import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { coursesApi, notesApi } from '../../services/api';
import { FileText, Sparkles, Bookmark, RotateCcw, Check, BookOpen } from 'lucide-react';

export default function StudyNotesView() {
  const [searchParams] = useSearchParams();

  const [courses, setCourses] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState(searchParams.get('topic') || '');
  const [loading, setLoading] = useState(false);
  const [notesData, setNotesData] = useState(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    coursesApi.getCourses().then((data) => {
      setCourses(data || []);
      // If query param passed, auto generate notes
      const initialTopic = searchParams.get('topic');
      if (initialTopic) {
        setSelectedTopic(initialTopic);
        handleGenerate(initialTopic);
      }
    });
  }, []);

  const handleGenerate = async (topicToUse) => {
    const topic = topicToUse || selectedTopic;
    if (!topic) return;

    setLoading(true);
    setSavedSuccess(false);
    try {
      const data = await notesApi.generateNotes(topic);
      setNotesData(data);
    } catch (err) {
      alert(err.message || 'Failed to generate study notes.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveNote = async () => {
    if (!notesData) return;
    try {
      await notesApi.saveNote({
        title: notesData.title || selectedTopic,
        sections: notesData.sections,
        sources: notesData.sources,
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      alert(err.message || 'Failed to save note');
    }
  };

  return (
    <div style={{ maxWidth: '920px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>AI Study Notes Library</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Retrieve structured, syllabus-grounded revision notes tailored to strengthen your weak concepts
        </p>
      </div>

      {/* Generator Controls */}
      <div className="panel" style={{ padding: '1.8rem', marginBottom: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', alignItems: 'end' }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Enter Syllabus Topic or Concept Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Search Algorithms, Bayes Theorem, Linear Regression, Normalization"
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleGenerate();
              }}
            />
          </div>

          <button
            onClick={() => handleGenerate()}
            className="btn-primary"
            style={{ padding: '11px 24px', gap: '8px' }}
            disabled={loading || !selectedTopic.trim()}
          >
            <Sparkles size={17} />
            <span>{loading ? 'Synthesizing...' : 'Generate Notes'}</span>
          </button>
        </div>
      </div>

      {/* Generated Content Viewer */}
      {loading ? (
        <div className="panel" style={{ padding: '3.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <Sparkles size={36} color="var(--primary)" className="animate-spin" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            Generating Grounded Notes for "{selectedTopic}"
          </h3>
          <p style={{ fontSize: '0.9rem', maxWidth: '420px', margin: '0 auto' }}>
            Retrieving relevant syllabus texts, structuring core explanations, and compiling key practice checks...
          </p>
        </div>
      ) : notesData ? (
        <div className="panel" style={{ padding: '2.5rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1.5px solid var(--border-light)',
              paddingBottom: '1.2rem',
              marginBottom: '2rem',
            }}
          >
            <div>
              <span className="badge badge-primary" style={{ marginBottom: '0.4rem' }}>
                GROUNDED SYLLABUS NOTES
              </span>
              <h2 style={{ fontSize: '1.7rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {notesData.title}
              </h2>
            </div>

            <div style={{ display: 'flex', gap: '0.8rem' }}>
              <button
                onClick={() => handleGenerate()}
                className="btn-secondary"
                style={{ padding: '8px 16px', fontSize: '0.88rem' }}
                title="Regenerate Notes"
              >
                <RotateCcw size={15} />
                <span>Regenerate</span>
              </button>

              <button
                onClick={handleSaveNote}
                className="btn-primary"
                style={{ padding: '8px 18px', fontSize: '0.88rem' }}
              >
                {savedSuccess ? (
                  <>
                    <Check size={16} />
                    <span>Saved!</span>
                  </>
                ) : (
                  <>
                    <Bookmark size={16} />
                    <span>Save to Library</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Note Sections */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {notesData.sections?.map((sec, i) => (
              <div key={i} style={{ borderBottom: i < notesData.sections.length - 1 ? '1px dashed var(--border-light)' : 'none', paddingBottom: '1.5rem' }}>
                <h4
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    color: 'var(--primary-dark)',
                    marginBottom: '0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <span
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: 'var(--primary-soft)',
                      color: 'var(--primary)',
                      fontSize: '0.8rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {i + 1}
                  </span>
                  {sec.heading}
                </h4>
                <div
                  style={{
                    fontSize: '0.96rem',
                    lineHeight: 1.7,
                    color: 'var(--text-secondary)',
                    whiteSpace: 'pre-line',
                  }}
                >
                  {sec.content}
                </div>
              </div>
            ))}
          </div>

          {/* Sources Attribution */}
          {notesData.sources && notesData.sources.length > 0 && (
            <div
              style={{
                marginTop: '2rem',
                paddingTop: '1.2rem',
                borderTop: '1px solid var(--border-light)',
                fontSize: '0.82rem',
                color: 'var(--text-muted)',
              }}
            >
              <strong>Retrieved Sources:</strong> {notesData.sources.join(' · ')}
            </div>
          )}
        </div>
      ) : (
        <div className="panel empty-state">
          <BookOpen size={48} className="empty-state-icon" />
          <h3 className="empty-state-title">Select or Search Any Topic</h3>
          <p className="empty-state-desc">
            Type any syllabus concept above to generate structured, syllabus-grounded revision materials.
          </p>
        </div>
      )}
    </div>
  );
}
