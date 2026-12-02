// Month-precision dates written as 'YYYY-MM'. An omitted end date means "ongoing".

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Months since year 0, so two dates can be subtracted. */
export function monthIndex(ym: string): number {
  const [year, month] = ym.split('-').map(Number);
  return year * 12 + (month - 1);
}

/** The month the site is built in. GitHub Actions rebuilds monthly, so "now" stays fresh. */
export function currentMonth(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function formatMonth(ym: string): string {
  const [year, month] = ym.split('-').map(Number);
  return `${MONTHS[month - 1]} ${year}`;
}

export function formatRange(start: string, end?: string): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`;
}

/** Inclusive length in months, the way LinkedIn counts it (Jan–Mar is 3 months). */
export function lengthInMonths(start: string, end?: string): number {
  return monthIndex(end ?? currentMonth()) - monthIndex(start) + 1;
}

/** Compact duration, e.g. "2y 5m". */
export function formatLength(months: number): string {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (!years) return `${rest}m`;
  return rest ? `${years}y ${rest}m` : `${years}y`;
}

/** Spoken duration for screen readers, e.g. "2 years 5 months". */
export function spellLength(months: number): string {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} year${years > 1 ? 's' : ''}`);
  if (rest) parts.push(`${rest} month${rest > 1 ? 's' : ''}`);
  return parts.join(' ');
}
