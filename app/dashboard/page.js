'use client';
import { useEffect, useState } from 'react';
import StatCard from '../../components/StatCard';
import EntryForm from '../../components/EntryForm';

export default function Dashboard() {
  const [user, setUser] = useState(null);
const [date, setDate] = useState('');

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    setUser(storedUser);
    setDate(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
    const interval = setInterval(() => {
      setDate(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { title: 'Today\'s Entries', value: 45, icon: 'fa-users' },
    { title: 'Active Visitors', value: 12, icon: 'fa-user-check' },
    { title: 'Total Logs', value: 1250, icon: 'fa-file-alt' },
    { title: 'Security Alerts', value: 3, icon: 'fa-shield-alt' },
  ];

  return (
    <div className="fade-in">
      <div style={{ background: 'var(--white)', padding: '2rem', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow)', marginBottom: '2rem' }}>
        <h1>Welcome, {user?.name || 'User'}!</h1>
        <p style={{ margin: '0.5rem 0' }}>{date}</p>
        <p>Securely manage gate entries, track visitors, and generate detailed reports.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {stats.map((stat, index) => (
          <StatCard key={index} title={stat.title} value={stat.value} icon={stat.icon} />
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <EntryForm />
        <div className="card slide-in">
          <h2 style={{ marginBottom: '1rem' }}>Recent Activity</h2>
          <table className="table">
            <thead>
              <tr>
                <th>Visitor</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>John Doe</td>
                <td>10:30 AM</td>
                <td>Entered</td>
              </tr>
              <tr>
                <td>Jane Smith</td>
                <td>11:15 AM</td>
                <td>Exited</td>
              </tr>
              <tr>
                <td>Mike Johnson</td>
                <td>12:00 PM</td>
                <td>Entered</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}