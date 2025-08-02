'use client';
import { useState, useEffect } from 'react';
import VisitorCard from '../../components/VisitorCard';
import Notification from '../../components/ui/Notification';

export default function VisitorManagement() {
  const [visitors, setVisitors] = useState([]);
  const [formData, setFormData] = useState({ name: '', contact: '', purpose: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Mock data for demo
    const mockVisitors = [
      { id: 1, name: 'John Doe', contact: '123-456-7890', purpose: 'Meeting' },
      { id: 2, name: 'Jane Smith', contact: '987-654-3210', purpose: 'Delivery' },
    ];
    setVisitors(mockVisitors);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.contact || !formData.purpose) {
      setMessage('Please fill all fields');
      return;
    }
    const newVisitor = { id: visitors.length + 1, ...formData };
    setVisitors([...visitors, newVisitor]);
    setFormData({ name: '', contact: '', purpose: '' });
    setMessage('Visitor added successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="fade-in">
      <h1 style={{ marginBottom: '1rem' }}>Visitor Management</h1>
      <p style={{ marginBottom: '2rem' }}>Add and manage visitor information.</p>
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>Add New Visitor</h2>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              className="input"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter visitor name"
            />
          </div>
          <div className="form-group">
            <label htmlFor="contact">Contact</label>
            <input
              id="contact"
              type="text"
              className="input"
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              placeholder="Enter contact number"
            />
          </div>
          <div className="form-group">
            <label htmlFor="purpose">Purpose</label>
            <input
              id="purpose"
              type="text"
              className="input"
              value={formData.purpose}
              onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
              placeholder="Enter visit purpose"
            />
          </div>
          <button type="submit" className="btn">Add Visitor</button>
        </form>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
        {visitors.map(visitor => (
          <VisitorCard key={visitor.id} visitor={visitor} />
        ))}
      </div>
      {message && <Notification message={message} type={message.includes('success') ? 'success' : 'error'} />}
    </div>
  );
}