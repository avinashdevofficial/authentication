import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import '../components/Form.css';

export function Profile() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name ?? '');

  useEffect(() => {
    if (user?.name != null) setName(user.name);
  }, [user?.name]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    setMessage({ type: '', text: '' });
    try {
      await updateProfile({ name: name.trim() });
      setMessage({ type: 'success', text: 'Profile updated.' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Update failed.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page">
      <div className="form-card">
        <h1 className="form-title">Profile</h1>
        <p className="form-subtitle">Manage your account details.</p>
        <div className="profile-info" style={{ marginBottom: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          <p><strong style={{ color: 'var(--text)' }}>Email:</strong> {user?.email}</p>
          <p><strong style={{ color: 'var(--text)' }}>ID:</strong> {user?._id}</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="profile-name">Name</label>
            <input
              id="profile-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={saving}
            />
          </div>
          {message.text && (
            <p className="form-error" style={message.type === 'success' ? { color: 'var(--success)' } : {}}>
              {message.text}
            </p>
          )}
          <button type="submit" className="btn btn-primary btn-block" disabled={saving}>
            {saving ? 'Saving…' : 'Save changes'}
          </button>
        </form>
      </div>
    </div>
  );
}
