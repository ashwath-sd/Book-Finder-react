import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import SubjectPills from '../components/SubjectPills';
import BookGrid from '../components/BookGrid';
import CatalogCardModal from '../components/CatalogCardModal';
import { browseSubject, FEATURED_SHELVES } from '../lib/openLibrary';

const PAGE_SIZE = 24;

export default function Browse() {
  const { subject: subjectParam } = useParams();
  const navigate = useNavigate();
  const active = FEATURED_SHELVES.find((s) => s.subject === subjectParam) || FEATURED_SHELVES[0];

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [offset, setOffset] = useState(0);
  const [total, setTotal] = useState(0);
  const [openBook, setOpenBook] = useState(null);

  const load = useCallback((subject, off) => {
    setLoading(true);
    browseSubject(subject, { offset: off, limit: PAGE_SIZE })
      .then((data) => {
        setBooks((prev) => (off === 0 ? data.docs : [...prev, ...data.docs]));
        setTotal(data.workCount || 0);
      })
      .catch(() => setBooks((prev) => (off === 0 ? [] : prev)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    setOffset(0);
    setBooks([]);
    load(active.subject, 0);
  }, [active.subject, load]);

  function loadMore() {
    const next = offset + PAGE_SIZE;
    setOffset(next);
    load(active.subject, next);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-24 pt-8">
      <div className="mb-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-brass">Browse the shelves</span>
        <h1 className="font-display text-3xl text-parchment mt-2">{active.label}</h1>
        {total > 0 && (
          <p className="font-mono text-[11px] text-ink-100 mt-1">{total.toLocaleString()} volumes catalogued</p>
        )}
      </div>

      <div className="mb-6">
        <SubjectPills active={active} onSelect={(s) => navigate(`/browse/${s.subject}`)} />
      </div>

      <BookGrid
        books={books}
        loading={loading}
        hasMore={books.length < total}
        onLoadMore={loadMore}
        onOpen={setOpenBook}
        emptyTitle="This shelf is empty"
        emptyHint="Try another subject from the row above."
      />

      <CatalogCardModal book={openBook} onClose={() => setOpenBook(null)} />
    </div>
  );
}
