export default function LoadingSpinner() {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100px',
      }}
    >
      <i
        className="fas fa-spinner fa-spin"
        style={{ fontSize: '2rem', color: 'var(--primary-blue)' }}
      ></i>
    </div>
  );
}