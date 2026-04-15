// Format a number as currency with TMT suffix
export function formatCurrency(amount: number): string {
  if (amount === 0) return '0 TMT';
  return amount.toLocaleString('ru-RU') + ' TMT';
}

// Russian month names (genitive case for dates)
const MONTHS_RU_SHORT = [
  'янв', 'фев', 'мар', 'апр', 'май', 'июн',
  'июл', 'авг', 'сен', 'окт', 'ноя', 'дек',
];

// Convert DD.MM.YYYY to a human-readable Russian date
export function formatDisplayDate(dateStr: string): string {
  const [dd, mm, yyyy] = dateStr.split('.').map(Number);
  return `${dd} ${MONTHS_RU_SHORT[mm - 1]} ${yyyy}`;
}

// Get today's date as DD.MM.YYYY
export function getTodayFormatted(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

// Convert a Date object to DD.MM.YYYY
export function dateToFormatted(date: Date): string {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

// Parse DD.MM.YYYY into a Date object
export function parseDateString(dateStr: string): Date {
  const [dd, mm, yyyy] = dateStr.split('.').map(Number);
  return new Date(yyyy, mm - 1, dd);
}
