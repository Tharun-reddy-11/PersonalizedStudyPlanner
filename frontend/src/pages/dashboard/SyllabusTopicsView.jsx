import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { coursesApi } from '../../services/api';
import { ListChecks, Plus, CheckCircle, Circle, FileText, HelpCircle, Layers } from 'lucide-react';

export default function SyllabusTopicsView() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState(searchParams.get('courseId') || '');
  const [courseData, setCourseData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [showAddTopic, setShowAddTopic] = useState(false);
  const [newTopic, setNewTopic] = useState({
    title: '',
    difficulty: 'MEDIUM',
    estimatedMinutes: 45,
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const data = await coursesApi.getCourses();
      setCourses(data || []);
      if (data && data.length > 0) {
        const initialId = searchParams.get('courseId') || data[0].id;
        setSelectedCourseId(initialId);
        fetchCourseDetails(initialId);
      } else {
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const fetchCourseDetails = async (id) => {
    try {
      setLoading(true);
      const data = await coursesApi.getCourse(id);
      setCourseData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCourse = (id) => {
    setSelectedCourseId(id);
    setSearchParams({ courseId: id });
    fetchCourseDetails(id);
  };

  const handleAddTopic = async (e) => {
    e.preventDefault();
    if (!newTopic.title) return;
    setSubmitting(true);
    try {
      await coursesApi.addTopic(selectedCourseId, newTopic);
      setShowAddTopic(false);
      setNewTopic({ title: '', difficulty: 'MEDIUM', estimatedMinutes: 45 });
      fetchCourseDetails(selectedCourseId);
    } catch (err) {
      alert(err.message || 'Failed to add topic');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleCompleted = async (topicId, currentStatus) => {
    try {
      await coursesApi.toggleTopicStatus(topicId, !currentStatus);
      fetchCourseDetails(selectedCourseId);
    } catch (err) {
      // optimistic update or refresh
      fetchCourseDetails(selectedCourseId);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>Syllabus & Topics</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Detailed syllabus breakdown, prerequisite tracking, and topic-wise study material
          </p>
        </div>

        {selectedCourseId && (
          <button
            onClick={() => setShowAddTopic(true)}
            className="btn-primary"
            style={{ padding: '10px 20px', gap: '8px' }}
          >
            <Plus size={17} />
            <span>Add Topic</span>
          </button>
        )}
      </div>

      {courses.length > 0 ? (
        <>
          {/* Course Tabs */}
          <div style={{ display: 'flex', gap: '0.8rem', overflowX: 'auto', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
            {courses.map((c) => (
              <button
                key={c.id}
                onClick={() => handleSelectCourse(c.id)}
                style={{
                  padding: '9px 18px',
                  borderRadius: 'var(--radius-full)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  border: '1.5px solid',
                  borderColor: String(c.id) === String(selectedCourseId) ? 'var(--primary)' : 'var(--border-light)',
                  backgroundColor: String(c.id) === String(selectedCourseId) ? 'var(--primary)' : '#ffffff',
                  color: String(c.id) === String(selectedCourseId) ? '#ffffff' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                {c.code}: {c.name}
              </button>
            ))}
          </div>

          {loading ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading syllabus topics...</div>
          ) : (
            <div className="panel" style={{ padding: '2rem' }}>
              <div className="panel-header">
                <div>
                  <h3 className="panel-title">{courseData?.name || 'Course Syllabus'}</h3>
                  <p className="panel-subtitle">
                    {courseData?.topics?.length || 0} Topics registered for this course
                  </p>
                </div>
              </div>

              {courseData?.topics && courseData.topics.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {courseData.topics.map((topic) => (
                    <div
                      key={topic.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '14px 18px',
                        background: topic.completed ? 'var(--bg-cream)' : '#ffffff',
                        border: '1.5px solid var(--border-light)',
                        borderRadius: 'var(--radius-sm)',
                        transition: 'var(--transition)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button
                          onClick={() => handleToggleCompleted(topic.id, topic.completed)}
                          style={{ color: topic.completed ? '#10b981' : '#94a3b8', cursor: 'pointer' }}
                          title={topic.completed ? 'Mark as pending' : 'Mark as completed'}
                        >
                          {topic.completed ? <CheckCircle size={22} /> : <Circle size={22} />}
                        </button>

                        <div>
                          <h4
                            style={{
                              fontSize: '1rem',
                              fontWeight: 700,
                              color: topic.completed ? 'var(--text-muted)' : 'var(--text-primary)',
                              textDecoration: topic.completed ? 'line-through' : 'none',
                              marginBottom: '0.2rem',
                            }}
                          >
                            {topic.title}
                          </h4>
                          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            <span
                              className={`badge ${
                                topic.difficulty === 'HARD'
                                  ? 'badge-danger'
                                  : topic.difficulty === 'MEDIUM'
                                  ? 'badge-warning'
                                  : 'badge-success'
                              }`}
                            >
                              {topic.difficulty || 'MEDIUM'}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '0.8rem' }}>
                        <button
                          onClick={() => navigate(`/dashboard/notes?topic=${encodeURIComponent(topic.title)}`)}
                          className="btn-secondary"
                          style={{ padding: '6px 14px', fontSize: '0.82rem' }}
                        >
                          <FileText size={15} />
                          <span>Generate Notes</span>
                        </button>

                        <button
                          onClick={() => navigate(`/dashboard/quiz?topic=${encodeURIComponent(topic.title)}`)}
                          className="btn-primary"
                          style={{ padding: '6px 14px', fontSize: '0.82rem' }}
                        >
                          <HelpCircle size={15} />
                          <span>Practice Quiz</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <ListChecks size={42} className="empty-state-icon" />
                  <p className="empty-state-title">No Topics Added For This Course</p>
                  <p className="empty-state-desc">
                    Add syllabus topics to start generating notes, diagnostic questions, and adaptive study plans.
                  </p>
                  <button onClick={() => setShowAddTopic(true)} className="btn-primary">
                    <Plus size={16} />
                    <span>Add First Topic</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="panel empty-state">
          <p className="empty-state-title">No Enrolled Courses</p>
          <p className="empty-state-desc">Add a course first before configuring its syllabus topics.</p>
          <button onClick={() => navigate('/dashboard/courses')} className="btn-primary">
            Go to My Courses
          </button>
        </div>
      )}

      {/* Add Topic Modal */}
      {showAddTopic && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(15, 23, 42, 0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
            padding: '1.5rem',
          }}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: 'var(--radius-lg)',
              maxWidth: '480px',
              width: '100%',
              padding: '2.2rem',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)' }}>Add Syllabus Topic</h3>
              <button onClick={() => setShowAddTopic(false)} style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
                ✕
              </button>
            </div>

            <form onSubmit={handleAddTopic}>
              <div className="form-group">
                <label className="form-label">
                  Topic Title <span className="req">*</span>
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. B-Trees & Indexing in DBMS"
                  value={newTopic.title}
                  onChange={(e) => setNewTopic({ ...newTopic, title: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Difficulty</label>
                  <select
                    className="form-select"
                    value={newTopic.difficulty}
                    onChange={(e) => setNewTopic({ ...newTopic, difficulty: e.target.value })}
                  >
                    <option value="EASY">Easy</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HARD">Hard</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Estimated Mins</label>
                  <input
                    type="number"
                    min="15"
                    max="180"
                    step="15"
                    className="form-input"
                    value={newTopic.estimatedMinutes}
                    onChange={(e) => setNewTopic({ ...newTopic, estimatedMinutes: parseInt(e.target.value) || 45 })}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button
                  type="button"
                  onClick={() => setShowAddTopic(false)}
                  className="btn-secondary"
                  style={{ flex: 1, padding: '10px' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ flex: 1, padding: '10px' }}
                  disabled={submitting}
                >
                  {submitting ? 'Adding...' : 'Save Topic'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
