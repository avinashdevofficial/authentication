import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Home() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="page">
      <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Welcome</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
        {isAuthenticated
          ? `Hello, ${user?.name}. You're logged in.`
          : 'Sign up or log in to access your profile and manage your account.'}
      </p>
      {isAuthenticated ? (
        <Link to="/profile" className="btn btn-primary">Go to Profile</Link>
      ) : (
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link to="/login" className="btn btn-ghost">Log in</Link>
          <Link to="/signup" className="btn btn-primary">Sign up</Link>
        </div>
      )}
    </div>
  );
}
