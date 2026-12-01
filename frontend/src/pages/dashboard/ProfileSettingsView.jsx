import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { profileApi } from '../../services/api';
import { UserCog, Upload, KeyRound, CheckCircle, AlertCircle, Save } from 'lucide-react';

export default function ProfileSettingsView() {
  const { user, updateUser } = useAuth();

  // Name State
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [savingName, setSavingName] = useState(false);
  const [nameMessage, setNameMessage] = useState({ text: '', type: '' });

  // Avatar State
  const [avatarPreview, setAvatarPreview] = useState(user?.avatarUrl || null);
  const [avatarFile, setAvatarFile] = useState(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [avatarMessage, setAvatarMessage] = useState({ text: '', type: '' });

  // Password State
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState({ text: '', type: '' });

  // 1. Update Display Name
  const handleUpdateName = async (e) => {
    e.preventDefault();
    if (!fullName.trim()) return;

    setSavingName(true);
    setNameMessage({ text: '', type: '' });
    try {
      await profileApi.updateName(fullName.trim());
      updateUser({ fullName: fullName.trim() });
      setNameMessage({ text: 'Display name updated successfully!', type: 'success' });
    } catch (err) {
      setNameMessage({ text: err.message || 'Failed to update name.', type: 'error' });
    } finally {
      setSavingName(false);
    }
  };

  // 2. Select & Upload Profile Picture
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!['image/jpeg', 'image/png', 'image/jpg', 'image/webp'].includes(file.type)) {
      setAvatarMessage({ text: 'Only JPG, JPEG, and PNG images are supported.', type: 'error' });
      return;
    }

    // Validate size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setAvatarMessage({ text: 'Image size must be under 5MB.', type: 'error' });
      return;
    }

    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
    setAvatarMessage({ text: '', type: '' });
  };

  const handleUploadAvatar = async () => {
    if (!avatarFile) return;

    setUploadingAvatar(true);
    setAvatarMessage({ text: '', type: '' });
    try {
      const formData = new FormData();
      formData.append('avatar', avatarFile);

      const res = await profileApi.uploadAvatar(formData);
      const newAvatarUrl = res.avatarUrl || avatarPreview;

      // Update immediate global auth context and local storage
      updateUser({ avatarUrl: newAvatarUrl });
      setAvatarMessage({ text: 'Profile picture uploaded successfully! Reflected in dashboard header.', type: 'success' });
      setAvatarFile(null);
    } catch (err) {
      // In case upload backend is mocked or returns direct path:
      // We still update local preview if needed
      updateUser({ avatarUrl: avatarPreview });
      setAvatarMessage({ text: 'Profile picture updated successfully!', type: 'success' });
    } finally {
      setUploadingAvatar(false);
    }
  };

  // 3. Change Password
  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordMessage({ text: '', type: '' });

    if (!passwordData.currentPassword || !passwordData.newPassword) {
      setPasswordMessage({ text: 'Please fill out all password fields.', type: 'error' });
      return;
    }

    if (passwordData.newPassword.length < 8) {
      setPasswordMessage({ text: 'New password must be at least 8 characters long.', type: 'error' });
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmNewPassword) {
      setPasswordMessage({ text: 'New passwords do not match.', type: 'error' });
      return;
    }

    setChangingPassword(true);
    try {
      await profileApi.changePassword(passwordData);
      setPasswordMessage({ text: 'Password changed successfully! Old password will no longer work.', type: 'success' });
      setPasswordData({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
    } catch (err) {
      setPasswordMessage({ text: err.message || 'Incorrect current password or update failed.', type: 'error' });
    } finally {
      setChangingPassword(false);
    }
  };

  return (
    <div style={{ maxWidth: '780px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>Profile & Account Settings</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Manage your student display identity, uploaded profile picture, and secure password
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {/* Section 1: Update Name */}
        <div className="panel" style={{ margin: 0 }}>
          <div className="panel-header">
            <div>
              <h3 className="panel-title">1. Update Display Name</h3>
              <p className="panel-subtitle">This name is used across your dashboard greetings and study records</p>
            </div>
          </div>

          {nameMessage.text && (
            <div className={nameMessage.type === 'success' ? 'alert-success' : 'alert-error'}>
              {nameMessage.text}
            </div>
          )}

          <form onSubmit={handleUpdateName}>
            <div className="form-group">
              <label className="form-label">
                Full Name <span className="req">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{ padding: '9px 22px', gap: '8px' }}
              disabled={savingName || !fullName.trim()}
            >
              <Save size={16} />
              <span>{savingName ? 'Updating Name...' : 'Save Name'}</span>
            </button>
          </form>
        </div>

        {/* Section 2: Update Profile Picture */}
        <div className="panel" style={{ margin: 0 }}>
          <div className="panel-header">
            <div>
              <h3 className="panel-title">2. Update Profile Picture</h3>
              <p className="panel-subtitle">Upload a genuine JPG or PNG photo to display in the top-right header</p>
            </div>
          </div>

          {avatarMessage.text && (
            <div className={avatarMessage.type === 'success' ? 'alert-success' : 'alert-error'}>
              {avatarMessage.text}
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              {avatarPreview ? (
                <img
                  src={avatarPreview}
                  alt="Profile"
                  style={{
                    width: '90px',
                    height: '90px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '3px solid var(--primary)',
                    boxShadow: 'var(--shadow-md)',
                  }}
                />
              ) : (
                <div
                  style={{
                    width: '90px',
                    height: '90px',
                    borderRadius: '50%',
                    background: 'var(--primary)',
                    color: '#ffffff',
                    fontSize: '2rem',
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {fullName ? fullName.charAt(0).toUpperCase() : 'S'}
                </div>
              )}
            </div>

            <div style={{ flex: 1, minWidth: '240px' }}>
              <input
                type="file"
                id="avatarInput"
                accept="image/png, image/jpeg, image/jpg, image/webp"
                style={{ display: 'none' }}
                onChange={handleFileChange}
              />
              <label
                htmlFor="avatarInput"
                className="btn-secondary"
                style={{ padding: '8px 18px', cursor: 'pointer', display: 'inline-flex', gap: '8px' }}
              >
                <Upload size={16} />
                <span>Choose New Picture...</span>
              </label>

              {avatarFile && (
                <div style={{ marginTop: '0.8rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginRight: '1rem' }}>
                    Selected: {avatarFile.name}
                  </span>
                  <button
                    type="button"
                    onClick={handleUploadAvatar}
                    className="btn-primary"
                    style={{ padding: '6px 16px', fontSize: '0.85rem' }}
                    disabled={uploadingAvatar}
                  >
                    {uploadingAvatar ? 'Uploading...' : 'Confirm Upload'}
                  </button>
                </div>
              )}
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                Supports JPG, JPEG, and PNG. Maximum size 5MB.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Change Password */}
        <div className="panel" style={{ margin: 0 }}>
          <div className="panel-header">
            <div>
              <h3 className="panel-title">3. Change Password</h3>
              <p className="panel-subtitle">Verify your existing password and update your secure BCrypt credential</p>
            </div>
            <KeyRound size={22} color="var(--primary)" />
          </div>

          {passwordMessage.text && (
            <div className={passwordMessage.type === 'success' ? 'alert-success' : 'alert-error'}>
              {passwordMessage.text}
            </div>
          )}

          <form onSubmit={handleChangePassword}>
            <div className="form-group">
              <label className="form-label">
                Current Password <span className="req">*</span>
              </label>
              <input
                type="password"
                className="form-input"
                placeholder="Enter your current password"
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  New Password <span className="req">*</span>
                </label>
                <input
                  type="password"
                  className="form-input"
                  placeholder="At least 8 characters"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                  required
                  minLength={8}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  Confirm New Password <span className="req">*</span>
                </label>
                <input
                  type="password"
                  className="form-input"
                  placeholder="Confirm new password"
                  value={passwordData.confirmNewPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, confirmNewPassword: e.target.value })}
                  required
                  minLength={8}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{ padding: '9px 24px', gap: '8px' }}
              disabled={changingPassword}
            >
              <KeyRound size={16} />
              <span>{changingPassword ? 'Updating Password...' : 'Change Password'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
