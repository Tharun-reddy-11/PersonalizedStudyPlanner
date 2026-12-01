import React, { useEffect, useState } from 'react';
import { profileApi } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { GraduationCap, Save, CheckCircle } from 'lucide-react';

export default function AcademicProfileView() {
  const { user, updateUser } = useAuth();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const [profile, setProfile] = useState({
    fullName: user?.fullName || '',
    programme: '',
    department: '',
    semester: 1,
    academicYear: '2026-2027',
    learningGoal: '',
    studyMinutesPerDay: 60,
    examDate: '',
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const data = await profileApi.getProfile();
      setProfile({
        fullName: data.full_name || user?.fullName || '',
        programme: data.programme || 'B.Tech Computer Science & Engineering',
        department: data.department || 'Computer Science',
        semester: data.semester || 1,
        academicYear: data.academic_year || '2026-2027',
        learningGoal: data.learning_goal || '',
        studyMinutesPerDay: data.study_minutes_per_day || 60,
        examDate: data.exam_date || '',
      });
    } catch (err) {
      setMessage({ text: 'Could not load existing profile. You can configure it now.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
    if (message.text) setMessage({ text: '', type: '' });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ text: '', type: '' });

    try {
      await profileApi.updateProfile({
        programme: profile.programme,
        department: profile.department,
        semester: parseInt(profile.semester) || 1,
        academicYear: profile.academicYear,
        learningGoal: profile.learningGoal,
        studyMinutesPerDay: parseInt(profile.studyMinutesPerDay) || 60,
        examDate: profile.examDate || null,
      });

      setMessage({ text: 'Academic profile updated successfully! Recommendations will now adapt.', type: 'success' });
    } catch (err) {
      setMessage({ text: err.message || 'Failed to update academic profile.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        Loading academic profile...
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '840px', margin: '0 auto' }}>
      <div className="panel">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">My Academic Profile</h2>
            <p className="panel-subtitle">Personalize your degree, study capacity, and academic milestones</p>
          </div>
          <GraduationCap size={28} color="var(--primary)" />
        </div>

        {message.text && (
          <div className={message.type === 'success' ? 'alert-success' : 'alert-error'}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              className="form-input"
              value={profile.fullName}
              disabled
              style={{ background: '#f8fafc', color: 'var(--text-muted)' }}
            />
            <small style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
              To edit your display name, visit Profile & Settings.
            </small>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">
                Programme or Degree <span className="req">*</span>
              </label>
              <input
                type="text"
                name="programme"
                className="form-input"
                placeholder="e.g. B.Tech Artificial Intelligence & Data Science"
                value={profile.programme}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Department or Branch
              </label>
              <input
                type="text"
                name="department"
                className="form-input"
                placeholder="e.g. Computer Science & Engineering"
                value={profile.department}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">
                Current Semester <span className="req">*</span>
              </label>
              <select
                name="semester"
                className="form-select"
                value={profile.semester}
                onChange={handleChange}
                required
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                  <option key={s} value={s}>
                    Semester {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                Academic Year
              </label>
              <input
                type="text"
                name="academicYear"
                className="form-input"
                placeholder="2026-2027"
                value={profile.academicYear}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">
                Available Study Minutes Per Day <span className="req">*</span>
              </label>
              <select
                name="studyMinutesPerDay"
                className="form-select"
                value={profile.studyMinutesPerDay}
                onChange={handleChange}
                required
              >
                <option value={30}>30 Minutes / day</option>
                <option value={60}>60 Minutes / day (Recommended)</option>
                <option value={90}>90 Minutes / day</option>
                <option value={120}>2 Hours / day</option>
                <option value={180}>3 Hours / day</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                Target Exam Date (Optional)
              </label>
              <input
                type="date"
                name="examDate"
                className="form-input"
                value={profile.examDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Academic Goal & Learning Target
            </label>
            <textarea
              name="learningGoal"
              rows={3}
              className="form-textarea"
              placeholder="e.g. Strengthen algorithmic thinking, achieve distinction in DBMS and Operating Systems, and prepare for campus placements."
              value={profile.learningGoal}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
            <button
              type="submit"
              className="btn-primary"
              style={{ padding: '12px 28px', gap: '8px' }}
              disabled={saving}
            >
              <Save size={17} />
              <span>{saving ? 'Saving Profile...' : 'Save Academic Profile'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
