'use client';
import { useState } from 'react';
import DataTable from '../../components/ui/DataTable';
import Notification from '../../components/ui/Notification';

export default function Reports() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reportData, setReportData] = useState([]);
  const [message, setMessage] = useState('');

  const handleGenerateReport = () => {
    if (!startDate || !endDate) {
      setMessage('Please select both start and end dates');
      return;
    }
    // Mock report data
    const mockReport = [
      { id: 1, visitor: 'John Doe', entryTime: '2025-07-24 10:30 AM', exitTime: '2025-07-24 12:30 PM', duration: '2h' },
      { id: 2, visitor: 'Jane Smith', entryTime: '2025-07-24 11:15 AM', exitTime: '2025-07-24 12:15 PM', duration: '1h' },
    ];
    setReportData(mockReport);
    setMessage('Report generated successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleExport = () => {
    // Mock export functionality
    setMessage('Report exported as PDF!');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="fade-in">
      <h1 style={{ marginBottom: '1rem' }}>Reports</h1>
      <p style={{ marginBottom: '2rem' }}>Generate and export entry/exit reports.</p>
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>Generate Report</h2>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <div className="form-group">
            <label htmlFor="startDate">Start Date</label>
            <input
              id="startDate"
              type="date"
              className="input"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="endDate">End Date</label>
            <input
              id="endDate"
              type="date"
              className="input"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
          <button className="btn" onClick={handleGenerateReport}>Generate</button>
          <button className="btn btn-secondary" onClick={handleExport} disabled={!reportData.length}>
            Export as PDF
          </button>
        </div>
        {reportData.length > 0 && (
          <DataTable
            headers={['Visitor', 'Entry Time', 'Exit Time', 'Duration']}
            data={reportData.map(report => ({
              visitor: report.visitor,
              entryTime: report.entryTime,
              exitTime: report.exitTime,
              duration: report.duration,
            }))}
          />
        )}
      </div>
      {message && <Notification message={message} type={message.includes('success') ? 'success' : 'error'} />}
    </div>
  );
}