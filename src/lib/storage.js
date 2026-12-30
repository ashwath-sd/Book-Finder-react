// LocalStorage-backed persistence for shelves, favorites, and search history.
// No backend required — everything lives on-device.

const KEYS = {
  SHELF: 'stacks:shelf',        // { [bookKey]: { status, book, addedAt } }
  HISTORY: 'stacks:history',    // [ query, ... ] most recent first
  THEME: 'stacks:theme',
};

export const STATUSES = {
  WANT: 'want',
  READING: 'reading',
  READ: 'read',
  FAVORITE: 'favorite',
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage unavailable (private mode, quota) — fail silently
  }
}

export function getShelf() {
  return read(KEYS.SHELF, {});
}

export function setShelfEntry(bookKey, entry) {
  const shelf = getShelf();
  shelf[bookKey] = entry;
  write(KEYS.SHELF, shelf);
  return shelf;
}

export function removeShelfEntry(bookKey) {
  const shelf = getShelf();
  delete shelf[bookKey];
  write(KEYS.SHELF, shelf);
  return shelf;
}

export function getHistory() {
  return read(KEYS.HISTORY, []);
}

export function pushHistory(query) {
  const trimmed = query.trim();
  if (!trimmed) return getHistory();
  let history = getHistory().filter(q => q.toLowerCase() !== trimmed.toLowerCase());
  history.unshift(trimmed);
  history = history.slice(0, 8);
  write(KEYS.HISTORY, history);
  return history;
}

export function clearHistory() {
  write(KEYS.HISTORY, []);
  return [];
}

export function getTheme() {
  return read(KEYS.THEME, 'dusk');
}

export function setTheme(theme) {
  write(KEYS.THEME, theme);
}
