import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { api } from '../../services/api';
import type { UserProfile } from '../../types';
import { Button, Input, Modal } from '../../components';
import { formatDate, getInitials } from '../../utils/helpers';
import './Profile.css';

export const Profile: React.FC = () => {
  const { user: authUser, logout } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [name, setName] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await api.getProfile();
      setProfile(response.data);
      setName(response.data.name || '');
    } catch (error) {
      console.error('Failed to load profile', error);
    }
  };

  const handleUpdateName = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await api.updateProfile(name);
      await loadProfile();
      setShowEditModal(false);
    } catch (err) {
      setError('Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);
    try {
      await api.changePassword(currentPassword, newPassword);
      setShowPasswordModal(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      alert('Password changed successfully');
    } catch (err) {
      setError('Failed to change password. Check your current password.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!profile || !authUser) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1 className="profile-title">Profile</h1>
      </div>

      <div className="profile-card">
        <div className="profile-avatar-section">
          <div className="profile-avatar-large">
            {getInitials(profile.name || profile.username)}
          </div>
          <div>
            <h2 className="profile-name">{profile.name || profile.username}</h2>
            <p className="profile-username">@{profile.username}</p>
          </div>
        </div>

        <div className="profile-info-section">
          <div className="profile-info-item">
            <span className="profile-info-label">Email</span>
            <span className="profile-info-value">{profile.email}</span>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-label">Member Since</span>
            <span className="profile-info-value">{formatDate(profile.createdAt)}</span>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-label">Total Entries</span>
            <span className="profile-info-value">{profile.diariesCount}</span>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-label">Total Tags</span>
            <span className="profile-info-value">{profile.tagsCount}</span>
          </div>
        </div>

        <div className="profile-actions">
          <Button variant="secondary" onClick={() => setShowEditModal(true)} fullWidth>
            Edit Profile
          </Button>
          <Button variant="secondary" onClick={() => setShowPasswordModal(true)} fullWidth>
            Change Password
          </Button>
          <Button variant="danger" onClick={handleLogout} fullWidth>
            Logout
          </Button>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Profile"
        maxWidth="sm"
      >
        <form onSubmit={handleUpdateName} className="profile-form">
          {error && <div className="profile-error">{error}</div>}
          <Input
            label="Name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            required
            fullWidth
          />
          <div className="profile-modal-actions">
            <Button type="button" variant="secondary" onClick={() => setShowEditModal(false)} fullWidth>
              Cancel
            </Button>
            <Button type="submit" isLoading={isLoading} fullWidth>
              Save
            </Button>
          </div>
        </form>
      </Modal>

      {/* Change Password Modal */}
      <Modal
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
        title="Change Password"
        maxWidth="sm"
      >
        <form onSubmit={handleChangePassword} className="profile-form">
          {error && <div className="profile-error">{error}</div>}
          <Input
            label="Current Password"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
            required
            fullWidth
          />
          <Input
            label="New Password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password"
            required
            fullWidth
          />
          <Input
            label="Confirm New Password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            required
            fullWidth
          />
          <div className="profile-modal-actions">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setShowPasswordModal(false)}
              fullWidth
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={isLoading} fullWidth>
              Change Password
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
