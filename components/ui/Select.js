export default function Select({ id, value, onChange, options }) {
  return (
    <select
      id={id}
      className="input"
      value={value}
      onChange={onChange}
      style={{ padding: '1rem', fontSize: '1rem' }}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}