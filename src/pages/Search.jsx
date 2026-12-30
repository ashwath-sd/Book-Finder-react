import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import BookGrid from '../components/BookGrid';
import CatalogCardModal from '../components/CatalogCardModal';
import { searchBooks } from '../lib/openLibrary';
import { pushHistory } from '../lib/storage';

const PAGE_SIZE = 24;

export default function Search() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const query = params.get('q') || '';

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [sort, setSort] = useState('');
  const [language, setLanguage] = useState('');
  const [openBook, setOpenBook] = useState(null);

  const load = useCallback((q, p, s, lang) => {
    if (!q) { setBooks([]); setTotal(0); return; }
    setLoading(true);
    searchBooks({ query: q, page: p, limit: PAGE_SIZE, sort: s || undefined, language: lang || undefined })
      .then((data) => {
        setBooks((prev) => (p === 1 ? data.docs : [...prev, ...data.docs]));
        setTotal(data.numFound);
      })
      .catch(() => setBooks((prev) => (p === 1 ? [] : prev)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    setPage(1);
    load(query, 1, sort, language);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, sort, language]);

  function handleSearch(q) {
    pushHistory(q);
    navigate(`/search?q=${encodeURIComponent(q)}`);
  }

  function loadMore() {
    const next = page + 1;
    setPage(next);
    load(query, next, sort, language);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-24 pt-8">
      <div className="mb-6 max-w-xl">
        <SearchBar initialValue={query} onSubmit={handleSearch} autoFocus={!query} />
      </div>

      {query ? (
        <>
          <FilterBar sort={sort} setSort={setSort} language={language} setLanguage={setLanguage} resultCount={total} />
          <div className="mt-6">
            <BookGrid
              books={books}
              loading={loading}
              hasMore={books.length < total}
              onLoadMore={loadMore}
              onOpen={setOpenBook}
              emptyTitle={`No results for “${query}”`}
              emptyHint="Check the spelling, or try searching by author or ISBN instead."
            />
          </div>
        </>
      ) : (
        <div className="text-center py-20">
          <p className="font-read text-ink-100 text-lg">Type a title, author, or ISBN above to search the catalog.</p>
        </div>
      )}

      <CatalogCardModal book={openBook} onClose={() => setOpenBook(null)} />
    </div>
  );
}
