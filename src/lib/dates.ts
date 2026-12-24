const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const pad = (n: number) => String(n).padStart(2, '0');

/** Local calendar date as YYYY-MM-DD, `days` away from `from`. */
export function dayOffset(days: number, from = new Date()): string {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + days);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Accepts only real calendar dates written YYYY-MM-DD. */
export function isDate(value: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(y, mo - 1, d);
  return date.getFullYear() === y && date.getMonth() === mo - 1 && date.getDate() === d;
}

/** Accepts 24-hour times written HH:MM. */
export const isTime = (value: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(value);

export function formatDate(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export function formatTime(time: string): string {
  const [h, m] = time.split(':').map(Number);
  return `${h % 12 || 12}${m ? `:${pad(m)}` : ''}${h < 12 ? 'am' : 'pm'}`;
}

const minutes = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

export const isBefore = (start: string, end: string) => minutes(start) < minutes(end);

export function formatTimeRange(start: string, end: string): string {
  const hours = Math.round(((minutes(end) - minutes(start)) / 60) * 10) / 10;
  return `${formatTime(start)} - ${formatTime(end)} (${hours} ${hours === 1 ? 'hour' : 'hours'})`;
}

/** Time for today's messages, date for older ones. */
export function formatStamp(at: number, now = new Date()): string {
  const d = new Date(at);
  return d.toDateString() === now.toDateString()
    ? formatTime(`${pad(d.getHours())}:${pad(d.getMinutes())}`)
    : `${MONTHS[d.getMonth()]} ${d.getDate()}`;
}

export function ageOn(birthdate: string, now = new Date()): number {
  const [y, m, d] = birthdate.split('-').map(Number);
  const hadBirthday = now.getMonth() + 1 > m || (now.getMonth() + 1 === m && now.getDate() >= d);
  return now.getFullYear() - y - (hadBirthday ? 0 : 1);
}
