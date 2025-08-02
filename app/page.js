'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleNavigation = (path) => {
    setLoading(true);
    setTimeout(() => {
      router.push(path);
      setLoading(false);
    }, 300);
  };

  return (
    <div className="fade-in" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      {/* <img
        src="/images/security-gate.jpg"
        alt="Security Gate"
        style={{
          width: '100%',
          maxHeight: '250px',
          objectFit: 'cover',
          borderRadius: 'var(--border-radius)',
          boxShadow: 'var(--shadow)',
          marginBottom: '2rem'
        }}
      /> */}
      <h1>GateGuard System</h1>
      <p style={{ maxWidth: '600px', margin: '1rem auto 2rem' }}>
        Streamline gate entry management with secure, efficient visitor tracking and reporting.
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button className="btn" onClick={() => handleNavigation('/login')} disabled={loading}>
          {loading ? <i className="fas fa-spinner fa-spin"></i> : 'Login'}
        </button>
        <button className="btn btn-secondary" onClick={() => handleNavigation('/register')} disabled={loading}>
          {loading ? <i className="fas fa-spinner fa-spin"></i> : 'Register'}
        </button>
      </div>
    </div>
  );
}