import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import '../../styles/ProfileSetupPage.css';

function ProfileSetupPage() {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const completeProfile = useAuthStore((state) => state.completeProfile);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name || !username) {
      setError('Please fill in all fields');
      return;
    }
    
    if (username.length < 3) {
      setError('Username must be at least 3 characters');
      return;
    }

    completeProfile(name, username);
    navigate('/gallery');
  };

  return (
    <div className="profile-setup-container">
      <div className="profile-setup-card">
        <h1 className="profile-title">Complete Your Profile</h1>
        <p className="profile-subtitle">Tell us more about yourself</p>
        
        <form onSubmit={handleSubmit} className="profile-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="johndoe"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError('');
              }}
              className="form-input"
            />
            <p className="username-hint">3-20 characters, letters and numbers only</p>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="profile-button">
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}

export default ProfileSetupPage;
