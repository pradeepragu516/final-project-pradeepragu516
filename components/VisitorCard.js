export default function VisitorCard({ visitor }) {
  return (
    <div
      className="card slide-in"
      style={{
        padding: '2rem',
        background: 'var(--white)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <i className="fas fa-user" style={{ fontSize: '2rem', color: 'var(--primary-blue)' }}></i>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 600 }}>{visitor.name}</h3>
      </div>
      <p style={{ color: 'var(--text-light)' }}><strong>Contact:</strong> {visitor.contact}</p>
      <p style={{ color: 'var(--text-light)' }}><strong>Purpose:</strong> {visitor.purpose}</p>
      <button
        className="btn btn-secondary"
        style={{ alignSelf: 'flex-start' }}
        onClick={() => alert(`Editing visitor: ${visitor.name}`)} // Mock edit action
      >
        Edit Visitor
      </button>
    </div>
  );
}