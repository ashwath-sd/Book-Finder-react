// Thin client around the Open Library API (free, no key required).
// Docs: https://openlibrary.org/developers/api

const BASE = 'https://openlibrary.org';

export function coverUrl(coverId, size = 'M') {
  if (!coverId) return null;
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}

export function coverUrlByIsbn(isbn, size = 'M') {
  if (!isbn) return null;
  return `https://covers.openlibrary.org/b/isbn/${isbn}-${size}.jpg`;
}

// Normalize a work/doc from any Open Library endpoint into one shared shape
export function normalizeDoc(doc) {
  return {
    key: doc.key?.replace('/works/', '') || doc.key,
    workKey: doc.key,
    title: doc.title,
    authors: doc.author_name || (doc.authors ? doc.authors.map(a => a.name || a.author?.key) : []) || [],
    firstPublishYear: doc.first_publish_year || doc.first_publish_date || null,
    coverId: doc.cover_i || doc.cover_id || null,
    coverEditionKey: doc.cover_edition_key || null,
    editionCount: doc.edition_count || null,
    subjects: doc.subject?.slice(0, 8) || [],
    isbn: doc.isbn?.[0] || null,
    language: doc.language || [],
    ratingsAverage: doc.ratings_average || null,
    numPagesMedian: doc.number_of_pages_median || null,
    publisher: doc.publisher?.[0] || null,
  };
}

// Generic search across title / author / ISBN / general query
export async function searchBooks({ query, page = 1, limit = 24, sort, language }) {
  const params = new URLSearchParams({
    q: query,
    page: String(page),
    limit: String(limit),
    fields: 'key,title,author_name,first_publish_year,cover_i,edition_count,subject,isbn,language,ratings_average,number_of_pages_median,publisher,cover_edition_key',
  });
  if (sort) params.set('sort', sort);
  if (language) params.set('language', language);

  const res = await fetch(`${BASE}/search.json?${params.toString()}`);
  if (!res.ok) throw new Error(`Search failed (${res.status})`);
  const data = await res.json();
  return {
    docs: (data.docs || []).map(normalizeDoc),
    numFound: data.numFound || 0,
  };
}

// Browse a large quantity of books by subject/genre shelf
export async function browseSubject(subject, { offset = 0, limit = 24 } = {}) {
  const slug = subject.toLowerCase().replace(/\s+/g, '_');
  const res = await fetch(`${BASE}/subjects/${encodeURIComponent(slug)}.json?limit=${limit}&offset=${offset}`);
  if (!res.ok) throw new Error(`Subject browse failed (${res.status})`);
  const data = await res.json();
  return {
    name: data.name,
    workCount: data.work_count,
    docs: (data.works || []).map(w => normalizeDoc({
      key: w.key,
      title: w.title,
      author_name: w.authors?.map(a => a.name),
      first_publish_year: w.first_publish_year,
      cover_i: w.cover_id,
      subject: w.subject,
      cover_edition_key: w.cover_edition_key,
    })),
  };
}

// Full detail for a single work, used by the catalog-card detail view
export async function getWorkDetail(workKey) {
  const key = workKey.startsWith('/works/') ? workKey : `/works/${workKey}`;
  const res = await fetch(`${BASE}${key}.json`);
  if (!res.ok) throw new Error(`Detail fetch failed (${res.status})`);
  const data = await res.json();
  return {
    key: key.replace('/works/', ''),
    title: data.title,
    description: typeof data.description === 'string' ? data.description : data.description?.value || null,
    subjects: data.subjects || [],
    covers: data.covers || [],
  };
}

export const FEATURED_SHELVES = [
  { label: 'Fiction', subject: 'fiction' },
  { label: 'Science Fiction', subject: 'science_fiction' },
  { label: 'Fantasy', subject: 'fantasy' },
  { label: 'Mystery', subject: 'mystery' },
  { label: 'Romance', subject: 'romance' },
  { label: 'History', subject: 'history' },
  { label: 'Biography', subject: 'biography' },
  { label: 'Philosophy', subject: 'philosophy' },
  { label: 'Poetry', subject: 'poetry' },
  { label: 'Science', subject: 'science' },
  { label: "Children's", subject: 'juvenile_fiction' },
  { label: 'Horror', subject: 'horror' },
];
