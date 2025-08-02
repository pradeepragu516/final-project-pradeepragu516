export default function Notification({ message, type }) {
  return (
    <div
      className="slide-in"
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        background: type === 'success' ? '#10b981' : '#ef4444',
        color: 'var(--white)',
        padding: '1rem',
        borderRadius: 'var(--border-radius)',
        boxShadow: 'var(--shadow)',
        zIndex: 1000,
      }}
    >
      {message}
    </div>
  );
}