export default function Layout({ children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--gray-bg)' }}>
      {children}
      <footer
        style={{
          textAlign: 'center',
          padding: '1.5rem',
          marginTop: 'auto',
          background: 'var(--primary-blue)',
          color: 'var(--white)',
          fontSize: '0.9rem',
        }}
      >
        <p>© 2025 GateGuard. All rights reserved.</p>
        <p>Secure Visitor Management System</p>
      </footer>
    </div>
  );
}