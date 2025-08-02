'use client';
import { useState, useEffect } from 'react';
import Notification from '../../components/ui/Notification';

export default function Profile() {
  const [formData, setFormData] = useState({ name: '', email: '', role: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    setFormData({ name: user.name || '', email: user.email || '', role: user.role || '' });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setMessage('Please fill all fields');
      return;
    }
    localStorage.setItem('user', JSON.stringify(formData));
    setMessage('Profile updated successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="fade-in">
      <h1 style={{ marginBottom: '1rem' }}>Profile</h1>
      <p style={{ marginBottom: '2rem' }}>Manage your account details.</p>
      <div className="card" style={{ maxWidth: '400px' }}>
        <h2 style={{ marginBottom: '1rem' }}>Update Profile</h2>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              className="input"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter your name"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className="input"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label htmlFor="role">Role</label>
            <select
              id="role"
              className="input"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            >
              <option value="Security Guard">Security Guard</option>
              <option value="Admin">Admin</option>
              <option value="Supervisor">Supervisor</option>
            </select>
          </div>
          <button type="submit" className="btn">Update Profile</button>
        </form>
      </div>
      {message && <Notification message={message} type={message.includes('success') ? 'success' : 'error'} />}
    </div>
  );
}