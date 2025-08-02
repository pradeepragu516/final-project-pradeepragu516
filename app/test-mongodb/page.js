'use client';
import { useState, useEffect } from 'react';
import styles from './test-mongodb.module.css';

export default function TestMongoDB() {
  const [status, setStatus] = useState('Checking MongoDB connection...');
  const [error, setError] = useState(null);
  const [userAdded, setUserAdded] = useState(null);

  // Test MongoDB connection
  useEffect(() => {
    async function testConnection() {
      try {
        const response = await fetch('/api/test-mongodb', {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        });
        const data = await response.json();
        if (data.success) {
          setStatus('✅ MongoDB connected successfully!');
        } else {
          setStatus('❌ MongoDB connection failed');
          setError(data.message);
        }
      } catch (err) {
        setStatus('❌ MongoDB connection failed');
        setError(err.message);
      }
    }
    testConnection();
  }, []);

  // Add a test user
  async function addTestUser() {
    try {
      const response = await fetch('/api/test-mongodb', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Test User',
          email: `test${Date.now()}@example.com`,
          password: 'Test123!',
          role: 'Security Guard',
        }),
      });
      const data = await response.json();
      if (data.success) {
        setUserAdded('✅ Test user added successfully!');
      } else {
        setUserAdded('❌ Failed to add test user');
        setError(data.message);
      }
    } catch (err) {
      setUserAdded('❌ Failed to add test user');
      setError(err.message);
    }
  }

  return (
    <div className={`${styles.container} fade-in`} style={{ maxWidth: '600px', margin: '4rem auto' }}>
      <div className={styles.card}>
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--primary-blue)' }}>
          MongoDB Connection Test
        </h2>
        <div className={styles.status}>
          <p><strong>Connection Status:</strong> {status}</p>
          {error && <p style={{ color: 'red' }}><strong>Error:</strong> {error}</p>}
        </div>
        <div className={styles.action}>
          <button
            onClick={addTestUser}
            className={styles.btn}
          >
            Add Test User
          </button>
          {userAdded && <p style={{ color: userAdded.includes('success') ? 'green' : 'red', marginTop: '1rem' }}>
            {userAdded}
          </p>}
        </div>
        <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          Check MongoDB Compass for the <code>gateentry</code> database (<code>users</code> collection).
        </p>
      </div>
    </div>
  );
}