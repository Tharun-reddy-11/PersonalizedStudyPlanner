import React, { useEffect, useState } from 'react';
import { coursesApi, analyticsApi, profileApi } from '../../services/api';
import { BookOpen, Plus, Trash2, ChevronRight, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CoursesView() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userSemester, setUserSemester] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCourse, setNewCourse] = useState({
    code: '',
    name: '',
    semester: 1,
    credits: 3,
    description: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const fetchCourses = async (sem) => {
    try {
      setLoading(true);
      const targetSem = sem || userSemester;
      const data = await coursesApi.getCourses(targetSem);
      setCourses(data || []);
    } catch (err) {
      console.error('Error loading courses:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    async function initUserAndCourses() {
      try {
        setLoading(true);
        let sem = 1;
        try {
          const overview = await analyticsApi.getOverview();
          if (overview?.currentSemester) {
            sem = overview.currentSemester;
          }
        } catch (e) {
          try {
            const prof = await profileApi.getProfile();
            if (prof?.semester) sem = prof.semester;
          } catch (err) {
            console.warn('Defaulting to semester 1');
          }
        }
        setUserSemester(sem);
        setNewCourse((prev) => ({ ...prev, semester: sem }));

        const data = await coursesApi.getCourses(sem);
        setCourses(data || []);
      } catch (err) {
        console.error('Error loading courses:', err);
      } finally {
        setLoading(false);
      }
    }
    initUserAndCourses();
  }, []);

  const handleAddCourse = async (e) => {
    e.preventDefault();
    if (!newCourse.code || !newCourse.name) return;
    setSubmitting(true);
    try {
      await coursesApi.createCourse(newCourse);
      setShowAddModal(false);
      setNewCourse({ code: '', name: '', semester: userSemester, credits: 3, description: '' });
      await fetchCourses(userSemester);
      setMessage(`Course ${newCourse.code} added successfully!`);
      setTimeout(() => setMessage(''), 4000);
    } catch (err) {
      alert(err.message || 'Failed to add course');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteCourse = async (id) => {
    if (!window.confirm('Are you sure you want to remove this course and its associated syllabus?')) return;
    try {
      await coursesApi.deleteCourse(id);
      fetchCourses(userSemester);
    } catch (err) {
      alert(err.message || 'Failed to delete course');
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '4px' }}>
            My Courses
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Manage your enrolled academic subjects, curriculum topics, and syllabus completion
          </p>
        </div>
        <button
          onClick={() => {
            setNewCourse((prev) => ({ ...prev, semester: userSemester }));
            setShowAddModal(true);
          }}
          className="btn-primary"
          style={{ padding: '10px 22px', gap: '8px' }}
        >
          <Plus size={18} />
          <span>Add Course</span>
        </button>
      </div>

      {message && <div className="alert-success" style={{ marginBottom: '1.5rem' }}>{message}</div>}

      {loading ? (
        <div style={{ padding: '3.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <div style={{ display: 'inline-block', width: '32px', height: '32px', border: '3px solid #e2e8f0', borderTopColor: '#2563eb', borderRadius: '50%', animation: 'spin 1s linear infinite', marginBottom: '1rem' }} />
          <div>Loading your semester courses...</div>
        </div>
      ) : courses.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '1.5rem' }}>
          {courses.map((course) => (
            <div key={course.id} className="panel" style={{ margin: 0, display: 'flex', flexDirection: 'column', transition: 'transform 0.2s, box-shadow 0.2s' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.8rem' }}>
                <div>
                  <span className="badge badge-primary" style={{ marginBottom: '0.4rem', fontSize: '0.74rem' }}>
                    {course.code} · Sem {course.semester} · {course.credits || 3} Credits
                  </span>
                  <h3 style={{ fontSize: '1.22rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>
                    {course.name}
                  </h3>
                </div>
                <button
                  onClick={() => handleDeleteCourse(course.id)}
                  style={{ color: '#ef4444', padding: '6px', background: 'transparent', border: 'none', cursor: 'pointer', borderRadius: '4px' }}
                  title="Remove Course"
                >
                  <Trash2 size={17} />
                </button>
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5, marginBottom: '1.2rem', flex: 1 }}>
                {course.description || 'Comprehensive standard engineering syllabus curriculum with concept diagnostics and adaptive practice sessions.'}
              </p>

              {/* Progress bar */}
              <div style={{ marginBottom: '1.2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.3rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Syllabus Mastery</span>
                  <span style={{ color: 'var(--primary)' }}>{course.completionPercent || 0}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${course.completionPercent || 0}%`,
                      height: '100%',
                      background: 'var(--primary)',
                      borderRadius: '4px',
                      transition: 'width 0.4s ease',
                    }}
                  />
                </div>
              </div>

              {/* Topics preview */}
              {course.topics && course.topics.length > 0 && (
                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '0.9rem', marginBottom: '1.2rem' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Layers size={13} />
                    Sample Topics
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {course.topics.map((t, i) => (
                      <span key={i} style={{ fontSize: '0.76rem', background: '#f8fafc', border: '1px solid #e2e8f0', padding: '3px 8px', borderRadius: '4px', color: '#334155' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', gap: '0.8rem' }}>
                <Link
                  to={`/dashboard/syllabus?courseId=${course.id}`}
                  className="btn-secondary"
                  style={{ flex: 1, padding: '9px', fontSize: '0.88rem', textAlign: 'center', justifyContent: 'center' }}
                >
                  <span>View Syllabus</span>
                  <ChevronRight size={15} />
                </Link>
                <Link
                  to={`/dashboard/quiz?courseId=${course.id}`}
                  className="btn-primary"
                  style={{ flex: 1, padding: '9px', fontSize: '0.88rem', textAlign: 'center', justifyContent: 'center' }}
                >
                  <span>Practice Quiz</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="panel empty-state">
          <BookOpen size={48} className="empty-state-icon" />
          <h3 className="empty-state-title">No Courses Added Yet</h3>
          <p className="empty-state-desc">
            You can add your semester courses to organize your syllabus, take diagnostic assessments, and receive personalized study plans.
          </p>
          <button
            onClick={() => {
              setNewCourse((prev) => ({ ...prev, semester: userSemester }));
              setShowAddModal(true);
            }}
            className="btn-primary"
          >
            <Plus size={17} />
            <span>Add Course</span>
          </button>
        </div>
      )}

      {/* Add Course Modal */}
      {showAddModal && (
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
              maxWidth: '520px',
              width: '100%',
              padding: '2.2rem',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Add New Course
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                style={{ color: 'var(--text-muted)', fontSize: '1.2rem', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddCourse}>
              <div className="form-group">
                <label className="form-label">
                  Course Code <span className="req">*</span>
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. CS501"
                  value={newCourse.code}
                  onChange={(e) => setNewCourse({ ...newCourse, code: e.target.value.toUpperCase() })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  Course Name <span className="req">*</span>
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Database Management Systems"
                  value={newCourse.name}
                  onChange={(e) => setNewCourse({ ...newCourse, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Semester</label>
                  <select
                    className="form-select"
                    value={newCourse.semester}
                    onChange={(e) => setNewCourse({ ...newCourse, semester: parseInt(e.target.value) })}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                      <option key={s} value={s}>
                        Semester {s} {s === userSemester ? '(Current)' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Credits</label>
                  <input
                    type="number"
                    min="1"
                    max="6"
                    className="form-input"
                    value={newCourse.credits}
                    onChange={(e) => setNewCourse({ ...newCourse, credits: parseInt(e.target.value) || 3 })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Description (Optional)</label>
                <textarea
                  className="form-textarea"
                  rows={3}
                  placeholder="Course objectives, core syllabus outline, or reference material..."
                  value={newCourse.description}
                  onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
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
                  {submitting ? 'Adding...' : 'Save Course'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
