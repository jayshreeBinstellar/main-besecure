export function splitName(fullName: string): { first: string; last: string; full: string } {
  const parts = (fullName || '').trim().split(/\s+/).filter(Boolean);
  const first = parts[0] || 'User';
  const last = parts.slice(1).join(' ') || 'Account';
  return { first, last, full: `${first} ${last}`.trim() };
}
