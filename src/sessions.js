// Turning the workbook into study sessions (a DAY of the plan, or a whole UNIT).
import { EXPRESSIONS, UNITS, TOTAL_DAYS, expressionsForDay } from './data/expressions.js';

export const pad = (n) => String(n).padStart(2, '0');
export const setAt = (arr, i, v) => arr.map((x, j) => (j === i ? v : x));

export const byId = (id) => EXPRESSIONS[id - 1];
export const unitOf = (item) => UNITS[item.unit - 1];

export function daySession(day) {
  const items = expressionsForDay(day);
  return {
    key: `day-${day}`, kind: 'day', day, title: `DAY ${day}`,
    subtitle: `표현 ${items[0].id}–${items[items.length - 1].id}`,
    ids: items.map((x) => x.id),
  };
}

export function unitSession(unit) {
  return {
    key: `unit-${unit.id}`, kind: 'unit', title: `UNIT ${pad(unit.id)}`,
    subtitle: `${unit.en} · ${unit.ko}`,
    ids: EXPRESSIONS.filter((x) => x.unit === unit.id).map((x) => x.id),
  };
}

// First day that still has unfinished expressions (null when all 50 are done).
export function nextDay(p) {
  for (let d = 1; d <= TOTAL_DAYS; d++) {
    if (expressionsForDay(d).some((x) => !p.completed[x.id])) return d;
  }
  return null;
}
