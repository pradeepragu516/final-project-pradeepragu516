export default function StatCard({ title, value, icon }) {
  return (
    <div
      className="card slide-in"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
        padding: '2rem',
        background: 'var(--white)',
      }}
    >
      <i
        className={`fas ${icon}`}
        style={{ fontSize: '2.5rem', color: 'var(--primary-blue)', opacity: 0.8 }}
      ></i>
      <div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 500, color: 'var(--text-light)' }}>{title}</h3>
        <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-dark)' }}>{value}</p>
      </div>
    </div>
  );
}