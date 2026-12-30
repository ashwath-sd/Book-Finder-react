import { useEffect, useMemo, useState } from 'react';
import { Heart, BookmarkPlus, BookOpen, CheckCircle2, Sparkles } from 'lucide-react';
import { useShelf, STATUSES } from '../context/ShelfContext';
import BookCard from '../components/BookCard';
import CatalogCardModal from '../components/CatalogCardModal';
import EmptyState from '../components/EmptyState';
import { SpineSkeleton } from '../components/Skeleton';
import { browseSubject } from '../lib/openLibrary';

const TABS = [
  { id: 'all', label: 'Everything', icon: Sparkles },
  { id: STATUSES.WANT, label: 'Want to Read', icon: BookmarkPlus },
  { id: STATUSES.READING, label: 'Reading', icon: BookOpen },
  { id: STATUSES.READ, label: 'Read', icon: CheckCircle2 },
  { id: 'favorite', label: 'Favorites', icon: Heart },
];

export default function MyShelf() {
  const { shelfList } = useShelf();
  const [tab, setTab] = useState('all');
  const [openBook, setOpenBook] = useState(null);
  const [recs, setRecs] = useState(null);

  const filtered = useMemo(() => {
    if (tab === 'all') return shelfList;
    if (tab === 'favorite') return shelfList.filter((e) => e.favorite);
    return shelfList.filter((e) => e.status === tab);
  }, [shelfList, tab]);

  const shelvedKeys = useMemo(() => new Set(shelfList.map((e) => e.key)), [shelfList]);

  // Simple recommendation: find the subject that shows up most across shelved
  // books, then pull more titles from that subject the user hasn't shelved yet.
  const topSubject = useMemo(() => {
    const counts = {};
    shelfList.forEach((e) => {
      (e.book?.subjects || []).forEach((s) => {
        counts[s] = (counts[s] || 0) + 1;
      });
    });
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    return entries[0]?.[0] || null;
  }, [shelfList]);

  useEffect(() => {
    if (!topSubject) { setRecs(null); return; }
    let cancelled = false;
    browseSubject(topSubject, { limit: 16 }).then((data) => {
      if (cancelled) return;
      const filteredRecs = data.docs.filter((b) => !shelvedKeys.has(b.key)).slice(0, 8);
      setRecs({ subject: topSubject, docs: filteredRecs });
    }).catch(() => setRecs(null));
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topSubject]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-24 pt-8">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-brass">Your card catalog</span>
      <h1 className="font-display text-3xl text-parchment mt-2 mb-6">My Shelf</h1>

      <div className="flex flex-wrap gap-1.5 mb-8">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider px-3 py-2 rounded-sm border transition-colors ${
              tab === id ? 'bg-brass border-brass text-ink-500 font-bold' : 'border-ink-100 text-parchment-dim hover:border-brass hover:text-brass'
            }`}
          >
            <Icon size={13} /> {label}
            {id !== 'all' && (
              <span className="ml-1 opacity-70">
                {id === 'favorite' ? shelfList.filter((e) => e.favorite).length : shelfList.filter((e) => e.status === id).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon="shelf"
          title="Nothing shelved here yet"
          hint="Open any book's catalog card and stamp it Want to Read, Reading, Read, or Favorite to add it here."
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-8 mb-14">
          {filtered
            .sort((a, b) => b.addedAt - a.addedAt)
            .map((e) => <BookCard key={e.key} book={e.book} onOpen={setOpenBook} />)}
        </div>
      )}

      {recs?.docs?.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={16} className="text-brass" />
            <h2 className="font-display text-xl text-parchment">
              More in {recs.subject.replace(/_/g, ' ')}
            </h2>
          </div>
          <p className="font-read text-ink-100 text-sm mb-4">Because you've shelved books on this subject.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4">
            {recs.docs.map((book) => <BookCard key={book.key} book={book} onOpen={setOpenBook} />)}
          </div>
        </section>
      )}

      {shelfList.length > 0 && !recs && (
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4 opacity-60">
          {Array.from({ length: 4 }).map((_, i) => <SpineSkeleton key={i} />)}
        </div>
      )}

      <CatalogCardModal book={openBook} onClose={() => setOpenBook(null)} />
    </div>
  );
}
