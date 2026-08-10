export function toYear(dateStr: string): string {
  if (dateStr === 'Present') return 'Present';
  const parts = dateStr.trim().split(' ');
  return parts[parts.length - 1];
}

export function yearRange(start: string, end: string): string {
  return `${toYear(start)}–${toYear(end)}`;
}
