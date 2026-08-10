export function toYear(dateStr: string): string {
  if (dateStr === 'Present') return 'Present';
  const parts = dateStr.trim().split(' ');
  return parts[parts.length - 1];
}

export function yearRange(start: string, end: string): string {
  return `${toYear(start)}–${toYear(end)}`;
}

// Two-letter badge for the career timeline. Not a real company logo —
// deliberately not sourcing/embedding trademarked company marks without
// rights to them; this is an honest text placeholder instead.
export function orgInitials(name: string): string {
  const words = name.split(/\s+/).filter((w) => !['of', 'the', 'and', 'at'].includes(w.toLowerCase()));
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}
