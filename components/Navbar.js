'use client';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Navbar() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: 'fa-home' },
    { name: 'Entry Logs', path: '/entry-logs', icon: 'fa-list' },
    { name: 'Visitor Management', path: '/visitor-management', icon: 'fa-users' },
    { name: 'Reports', path: '/reports', icon: 'fa-chart-bar' },
    { name: 'Settings', path: '/settings', icon: 'fa-cog' },
    { name: 'Profile', path: '/profile', icon: 'fa-user' },
  ];

  const handleNavigation = (path) => {
    setLoading(true);
    setTimeout(() => {
      router.push(path);
      setLoading(false);
    }, 300);
  };

  return (
    <nav
      style={{
        background: 'var(--primary-blue)',
        color: 'var(--white)',
        padding: '1.5rem',
        boxShadow: 'var(--shadow)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <img src="/images/logo.png" alt="GateGuard Logo" style={{ height: '40px', borderRadius: '4px' }} />
          <h1 style={{ fontSize: '1.8rem', fontWeight: 600 }}>
            <i className="fas fa-shield-alt" style={{ marginRight: '0.5rem' }}></i>
            GateGuard
          </h1>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {isClient &&
            menuItems.map((item) => (
              <button
                key={item.name}
                className="btn"
                style={{
                  background: 'transparent',
                  border: 'none',
                  fontSize: '1rem',
                  padding: '0.75rem 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  opacity: loading ? 0.7 : 1,
                }}
                onClick={() => handleNavigation(item.path)}
                disabled={loading}
              >
                <i className={`fas ${item.icon}`}></i>
                {item.name}
              </button>
            ))}
        </div>
      </div>
    </nav>
  );
}
