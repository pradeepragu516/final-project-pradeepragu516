'use client';
import { useState } from 'react';
import Notification from '../../components/ui/Notification';

export default function Settings() {
  const [formData, setFormData] = useState({ gateName: 'Main Gate', alertThreshold: 5, logRetention: 30 });
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock save settings
    localStorage.setItem('settings', JSON.stringify(formData));
    setMessage('Settings saved successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="fade-in">
      <h1 style={{ marginBottom: '1rem' }}>Settings</h1>
      <p style={{ marginBottom: '2rem' }}>Configure system settings for gate management.</p>
      <div className="card">
        <h2 style={{ marginBottom: '1rem' }}>System Configuration</h2>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
          <div className="form-group">
            <label htmlFor="gateName">Gate Name</label>
            <input
              id="gateName"
              type="text"
              className="input"
              value={formData.gateName}
              onChange={(e) => setFormData({ ...formData, gateName: e.target.value })}
              placeholder="Enter gate name"
            />
          </div>
          <div className="form-group">
            <label htmlFor="alertThreshold">Alert Threshold (visitors/hour)</label>
            <input
              id="alertThreshold"
              type="number"
              className="input"
              value={formData.alertThreshold}
              onChange={(e) => setFormData({ ...formData, alertThreshold: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label htmlFor="logRetention">Log Retention (days)</label>
            <input
              id="logRetention"
              type="number"
              className="input"
              value={formData.logRetention}
              onChange={(e) => setFormData({ ...formData, logRetention: e.target.value })}
            />
          </div>
          <button type="submit" className="btn">Save Settings</button>
        </form>
      </div>
      {message && <Notification message={message} type="success" />}
    </div>
  );
}