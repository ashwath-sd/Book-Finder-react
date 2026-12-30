import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import BookCard from '../components/BookCard';
import CatalogCardModal from '../components/CatalogCardModal';
import { SpineSkeleton } from '../components/Skeleton';
import { browseSubject, FEATURED_SHELVES } from '../lib/openLibrary';
import { pushHistory } from '../lib/storage';

const HOME_SHELVES = FEATURED_SHELVES.slice(0, 6);

export default function Home() {
  const navigate = useNavigate();
  const [rows, setRows] = useState({});
  const [openBook, setOpenBook] = useState(null);

  useEffect(() => {
    let cancelled = false;
    HOME_SHELVES.forEach((shelf) => {
      browseSubject(shelf.subject, { limit: 8 }).then((data) => {
        if (!cancelled) setRows((prev) => ({ ...prev, [shelf.subject]: data }));
      }).catch(() => {
        if (!cancelled) setRows((prev) => ({ ...prev, [shelf.subject]: { docs: [] } }));
      });
    });
    return () => { cancelled = true; };
  }, []);

  function handleSearch(query) {
    pushHistory(query);
    navigate(`/search?q=${encodeURIComponent(query)}`);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-24">
      {/* Hero */}
      <section className="pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-brass">Est. in the reading room</span>
          <h1 className="font-display text-4xl sm:text-5xl text-parchment leading-[1.05] mt-3 text-balance">
            Find your next book in the stacks.
          </h1>
          <p className="font-read text-parchment-dim/80 text-lg mt-4 leading-relaxed">
            Search millions of titles from the open library, browse the shelves by subject,
            and keep your own card-catalog of what you want to read, are reading, and have finished.
          </p>
        </div>
        <div className="max-w-xl mt-8">
          <SearchBar onSubmit={handleSearch} />
        </div>
      </section>

      {/* Shelves */}
      <div className="space-y-12">
        {HOME_SHELVES.map((shelf) => {
          const data = rows[shelf.subject];
          return (
            <section key={shelf.subject}>
              <div className="flex items-end justify-between mb-3">
                <div>
                  <h2 className="font-display text-2xl text-parchment">{shelf.label}</h2>
                  {data?.workCount ? (
                    <p className="font-mono text-[11px] text-ink-100 tracking-wide mt-0.5">
                      {data.workCount.toLocaleString()} volumes on this shelf
                    </p>
                  ) : null}
                </div>
                <button
                  onClick={() => navigate(`/browse/${shelf.subject}`)}
                  className="flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-brass hover:text-brass-light shrink-0"
                >
                  Full shelf <ArrowRight size={13} />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4">
                {data?.docs?.length
                  ? data.docs.slice(0, 8).map((book) => (
                      <BookCard key={book.key} book={book} onOpen={setOpenBook} />
                    ))
                  : Array.from({ length: 8 }).map((_, i) => <SpineSkeleton key={i} />)}
              </div>

              <div className="shelf-ledge mt-3" />
            </section>
          );
        })}
      </div>

      <CatalogCardModal book={openBook} onClose={() => setOpenBook(null)} />
    </div>
  );
}
