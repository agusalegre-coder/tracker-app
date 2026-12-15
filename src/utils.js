// Funciones comunes de JavaScript: no usan React, solo reciben datos y devuelven datos.

const DAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MONTHS = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

const pad = (number) => String(number).padStart(2, '0');

// Cada día se identifica con un texto como "2026-12-15", en hora local.
export function toDateKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function fromDateKey(key) {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(key, amount) {
  const date = fromDateKey(key);
  date.setDate(date.getDate() + amount);
  return toDateKey(date);
}

export function dateTitle(key) {
  const today = toDateKey(new Date());
  if (key === today) return 'Hoy';
  if (key === addDays(today, -1)) return 'Ayer';
  if (key === addDays(today, 1)) return 'Mañana';
  const name = DAYS[fromDateKey(key).getDay()];
  return name[0].toUpperCase() + name.slice(1);
}

export function dateSubtitle(key) {
  const date = fromDateKey(key);
  return `${date.getDate()} de ${MONTHS[date.getMonth()]} de ${date.getFullYear()}`;
}

export function newId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// 5400 segundos -> "1 h 30 min"
export function formatDuration(seconds) {
  if (seconds > 0 && seconds < 60) return `${seconds} s`;
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} min`;
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}

// 5400 segundos -> "01:30:00"
export function formatClock(seconds) {
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map(pad)
    .join(':');
}

// 12500.5 -> "$12.500,50"
export function formatMoney(amount) {
  const [whole, cents] = amount.toFixed(2).split('.');
  const withDots = whole.replace(/\B(?=(\d{3})+$)/g, '.');
  return `$${withDots}${cents === '00' ? '' : `,${cents}`}`;
}

// Entiende "1500", "1.500", "1500,50" y "1500.50". Devuelve null si no es un número.
export function parseMoney(text) {
  let clean = text.replace(/[$\s]/g, '');
  if (clean.includes(',') || /^\d{1,3}(\.\d{3})+$/.test(clean)) {
    clean = clean.replace(/\./g, '').replace(',', '.');
  }
  return /^\d+(\.\d+)?$/.test(clean) ? Number(clean) : null;
}

// Convierte los campos "horas" y "minutos" a segundos. Devuelve null si no son válidos.
export function parseDuration(hoursText, minutesText) {
  const hours = hoursText.trim() || '0';
  const minutes = minutesText.trim() || '0';
  if (!/^\d+$/.test(hours) || !/^\d+$/.test(minutes)) return null;
  const seconds = Number(hours) * 3600 + Number(minutes) * 60;
  return seconds > 0 && seconds <= 24 * 3600 ? seconds : null;
}

export function sumSeconds(items) {
  return items.reduce((total, item) => total + item.seconds, 0);
}

// Cada registro guarda el valor por hora que tenías al cargarlo, así un aumento
// no cambia lo ya ganado. Si todavía no había un valor, usa el actual.
export function earnings(session, currentRate) {
  return (session.seconds / 3600) * (session.rate ?? currentRate);
}

export function timerSeconds(timer, now) {
  const running = timer.startedAt ? Math.max(0, now - timer.startedAt) : 0;
  return Math.floor((timer.savedMs + running) / 1000);
}
