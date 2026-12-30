// Generates a stable, Dewey-flavored "call number" from a book's key so the
// catalog card always shows the same number for the same book, purely cosmetic.
export function callNumberFor(book) {
  const str = `${book.title}-${book.authors?.[0] || ''}`;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  const dewey = 100 + (hash % 899);
  const letters = (book.authors?.[0] || book.title || 'XX').replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase() || 'GEN';
  const year = book.firstPublishYear ? String(book.firstPublishYear).slice(-2) : '00';
  return `${dewey}.${(hash % 90) + 10} ${letters} '${year}`;
}
