import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getShelf, setShelfEntry, removeShelfEntry, STATUSES } from '../lib/storage';

const ShelfContext = createContext(null);

export function ShelfProvider({ children }) {
  const [shelf, setShelf] = useState(() => getShelf());
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, tone = 'brass') => {
    setToast({ message, tone, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const getStatus = useCallback((bookKey) => shelf[bookKey]?.status || null, [shelf]);
  const isFavorite = useCallback((bookKey) => !!shelf[bookKey]?.favorite, [shelf]);

  const setStatus = useCallback((book, status) => {
    const existing = shelf[book.key] || {};
    const next = status === existing.status ? null : status;
    if (next === null) {
      const updated = { ...existing, status: undefined };
      if (!updated.favorite) {
        const s = removeShelfEntry(book.key);
        setShelf(s);
      } else {
        const s = setShelfEntry(book.key, { ...updated, status: null, book, addedAt: existing.addedAt || Date.now() });
        setShelf(s);
      }
      showToast(`Removed from shelf`);
      return;
    }
    const s = setShelfEntry(book.key, { ...existing, status: next, book, addedAt: existing.addedAt || Date.now() });
    setShelf(s);
    const labels = { [STATUSES.WANT]: 'Want to Read', [STATUSES.READING]: 'Reading', [STATUSES.READ]: 'Read' };
    showToast(`Stamped “${book.title}” — ${labels[next]}`);
  }, [shelf, showToast]);

  const toggleFavorite = useCallback((book) => {
    const existing = shelf[book.key] || {};
    const nextFav = !existing.favorite;
    if (!nextFav && !existing.status) {
      const s = removeShelfEntry(book.key);
      setShelf(s);
      showToast('Removed from favorites');
      return;
    }
    const s = setShelfEntry(book.key, { ...existing, favorite: nextFav, book, addedAt: existing.addedAt || Date.now() });
    setShelf(s);
    showToast(nextFav ? `Added “${book.title}” to favorites` : 'Removed from favorites');
  }, [shelf, showToast]);

  const shelfList = useMemo(() => Object.entries(shelf).map(([key, v]) => ({ key, ...v })), [shelf]);

  const value = useMemo(() => ({
    shelf, shelfList, getStatus, isFavorite, setStatus, toggleFavorite, toast, showToast,
  }), [shelf, shelfList, getStatus, isFavorite, setStatus, toggleFavorite, toast, showToast]);

  return <ShelfContext.Provider value={value}>{children}</ShelfContext.Provider>;
}

export function useShelf() {
  const ctx = useContext(ShelfContext);
  if (!ctx) throw new Error('useShelf must be used within ShelfProvider');
  return ctx;
}

export { STATUSES };
