'use client';
import { useState, useEffect } from 'react';
import DataTable from '../../components/ui/DataTable';
import Notification from '../../components/ui/Notification';

export default function EntryLogs() {
  const [logs, setLogs] = useState([]);
  const [filter, setFilter] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Mock data for demo
    const mockLogs = [
      { id: 1, visitor: 'John Doe', time: '2025-07-24 10:30 AM', status: 'Entered', duration: '2h' },
      { id: 2, visitor: 'Jane Smith', time: '2025-07-24 11:15 AM', status: 'Exited', duration: '1h' },
      { id: 3, visitor: 'Mike Johnson', time: '2025-07-24 12:00 PM', status: 'Entered', duration: '0.5h' },
    ];
    setLogs(mockLogs);
  }, []);

  const filteredLogs = logs.filter(log => 
    log.visitor.toLowerCase().includes(filter.toLowerCase()) ||
    log.status.toLowerCase().includes(filter.toLowerCase())
  );

  const handleDelete = (id) => {
    setLogs(logs.filter(log => log.id !== id));
    setMessage('Log deleted successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="fade-in">
      <h1 style={{ marginBottom: '1rem' }}>Entry Logs</h1>
      <p style={{ marginBottom: '2rem' }}>View and manage all gate entry records.</p>
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <input
            type="text"
            className="input"
            placeholder="Search by visitor or status..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          <button className="btn">Clear Filter</button>
        </div>
        <DataTable
          headers={['Visitor', 'Time', 'Status', 'Duration', 'Actions']}
          data={filteredLogs.map(log => ({
            ...log,
            actions: (
              <button className="btn btn-secondary" onClick={() => handleDelete(log.id)}>
                Delete
              </button>
            ),
          }))}
        />
      </div>
      {message && <Notification message={message} type="success" />}
    </div>
  );
}