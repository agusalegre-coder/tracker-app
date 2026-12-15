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

export function plural(count, word) {
  return `${count} ${word}${count === 1 ? '' : 's'}`;
}

// --- Meses: se identifican con un texto como "2026-12" ---

export function addMonths(month, amount) {
  const [year, number] = month.split('-').map(Number);
  return toDateKey(new Date(year, number - 1 + amount, 1)).slice(0, 7);
}

export function monthTitle(month) {
  const [year, number] = month.split('-').map(Number);
  return `${MONTHS[number - 1]} ${year}`;
}

// Los días del mes, con null adelante para que el 1 caiga en su columna (lunes primero).
export function monthDays(month) {
  const [year, number] = month.split('-').map(Number);
  const emptyCells = (new Date(year, number - 1, 1).getDay() + 6) % 7;
  const length = new Date(year, number, 0).getDate();
  const days = Array.from({ length }, (_, index) => `${month}-${pad(index + 1)}`);
  return [...Array(emptyCells).fill(null), ...days];
}

// Días seguidos cumplidos. Si hoy todavía no lo marcaste, la racha de ayer sigue viva.
export function currentStreak(doneDates, today) {
  let day = doneDates.includes(today) ? today : addDays(today, -1);
  let count = 0;
  while (doneDates.includes(day)) {
    count += 1;
    day = addDays(day, -1);
  }
  return count;
}

// La primera versión guardaba un objetivo por día. Junta los que tienen el mismo
// texto en uno solo, con la lista de días cumplidos.
export function migrateGoals(saved) {
  const result = [];
  for (const goal of saved) {
    if (goal.doneDates) {
      result.push(goal);
      continue;
    }
    const sameText = (item) => item.text.toLowerCase() === goal.text.toLowerCase();
    let target = result.find(sameText);
    if (!target) {
      target = { id: goal.id, text: goal.text, doneDates: [] };
      result.push(target);
    }
    if (goal.done && !target.doneDates.includes(goal.date)) target.doneDates.push(goal.date);
  }
  return result;
}

// --- Horarios: textos como "09:30" ---

export function toTime(date) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

// Pone los dos puntos mientras escribís: "930" -> "9:30", "1730" -> "17:30"
export function formatTimeInput(text) {
  const digits = text.replace(/\D/g, '').slice(0, 4);
  return digits.length < 3 ? digits : `${digits.slice(0, -2)}:${digits.slice(-2)}`;
}

// "9" -> "09:00", "9:30" -> "09:30". Devuelve null si la hora no existe.
export function parseTime(text) {
  const match = /^(\d{1,2})(?::(\d{2}))?$/.exec(text);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2] ?? 0);
  return hours < 24 && minutes < 60 ? `${pad(hours)}:${pad(minutes)}` : null;
}

// Segundos entre la entrada y la salida. Si la salida es "antes", fue al día siguiente.
export function shiftSeconds(start, end) {
  const toMinutes = (time) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
  const minutes = (toMinutes(end) - toMinutes(start) + 24 * 60) % (24 * 60);
  return minutes * 60;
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

export function sumEarnings(sessions, currentRate) {
  return sessions.reduce((total, session) => total + earnings(session, currentRate), 0);
}
