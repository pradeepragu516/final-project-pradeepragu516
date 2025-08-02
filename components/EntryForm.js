'use client';
import { useState } from 'react';
import Button from './ui/Button';
import Input from './ui/Input';
import Select from './ui/Select';
import Notification from './ui/Notification';

export default function EntryForm() {
  const [formData, setFormData] = useState({ visitorName: '', entryTime: '', status: 'Entered' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.visitorName || !formData.entryTime) {
      setMessage('Please fill all fields');
      return;
    }
    setLoading(true);
    try {
      const token = localStorage.getItem('token'); // Assuming token is stored in localStorage
      const response = await fetch('/api/logs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (data.success) {
        setMessage('Entry logged successfully!');
        setFormData({ visitorName: '', entryTime: '', status: 'Entered' });
      } else {
        setMessage(data.message || 'Failed to log entry');
      }
    } catch (error) {
      setMessage('Failed to log entry');
    }
    setLoading(false);
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="card slide-in">
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Log New Entry</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem' }}>
        <div className="form-group">
          <label htmlFor="visitorName">Visitor Name</label>
          <Input
            id="visitorName"
            type="text"
            value={formData.visitorName}
            onChange={(e) => setFormData({ ...formData, visitorName: e.target.value })}
            placeholder="Enter visitor name"
          />
        </div>
        <div className="form-group">
          <label htmlFor="entryTime">Entry Time</label>
          <Input
            id="entryTime"
            type="datetime-local"
            value={formData.entryTime}
            onChange={(e) => setFormData({ ...formData, entryTime: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label htmlFor="status">Status</label>
          <Select
            id="status"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            options={[
              { value: 'Entered', label: 'Entered' },
              { value: 'Exited', label: 'Exited' },
            ]}
          />
        </div>
        <Button type="submit" loading={loading}>Log Entry</Button>
      </form>
      {message && <Notification message={message} type={message.includes('success') ? 'success' : 'error'} />}
    </div>
  );
}
