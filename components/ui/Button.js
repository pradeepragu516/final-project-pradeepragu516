export default function Button({ children, type = 'button', loading = false, ...props }) {
  return (
    <button
      type={type}
      className="btn"
      disabled={loading}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        opacity: loading ? 0.7 : 1,
      }}
      {...props}
    >
      {loading && <i className="fas fa-spinner fa-spin"></i>}
      {children}
    </button>
  );
}