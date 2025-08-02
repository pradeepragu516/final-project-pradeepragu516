export default function Input({ id, type = 'text', value, onChange, placeholder, ...props }) {
  return (
    <input
      id={id}
      type={type}
      className="input"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={{ padding: '1rem', fontSize: '1rem' }}
      {...props}
    />
  );
}