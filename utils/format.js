export function formatDateTime(date) {
  if (!date) return 'N/A';
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function calculateDuration(entryTime, exitTime) {
  if (!entryTime || !exitTime) return 'N/A';
  const entry = new Date(entryTime);
  const exit = new Date(exitTime);
  const diff = (exit - entry) / 1000 / 60; // Minutes
  return `${Math.round(diff)} minutes`;
}