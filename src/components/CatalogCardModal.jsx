import { useEffect, useState } from 'react';
import { X, Heart, BookOpen, BookmarkPlus, CheckCircle2 } from 'lucide-react';
import { coverUrl, getWorkDetail } from '../lib/openLibrary';
import { callNumberFor } from '../lib/callNumber';
import { useShelf, STATUSES } from '../context/ShelfContext';

const STATUS_BUTTONS = [
  { status: STATUSES.WANT, label: 'Want to Read', icon: BookmarkPlus },
  { status: STATUSES.READING, label: 'Reading', icon: BookOpen },
  { status: STATUSES.READ, label: 'Read', icon: CheckCircle2 },
];

export default function CatalogCardModal({ book, onClose }) {
  const { getStatus, isFavorite, setStatus, toggleFavorite } = useShelf();
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setDetail(null);
    setLoading(true);
    if (book?.workKey || book?.key) {
      getWorkDetail(book.workKey || book.key)
        .then((d) => { if (!cancelled) setDetail(d); })
        .catch(() => {})
        .finally(() => { if (!cancelled) setLoading(false); });
    }
    return () => { cancelled = true; };
  }, [book]);

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose(); }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!book) return null;

  const cover = coverUrl(book.coverId, 'L');
  const status = getStatus(book.key);
  const fav = isFavorite(book.key);
  const callNumber = callNumberFor(book);
  const subjects = (detail?.subjects || book.subjects || []).slice(0, 6);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/80 backdrop-blur-sm perspective"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Catalog card for ${book.title}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="catalog-paper relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-sm animate-flipIn"
      >
        {/* Guide holes like a real index card */}
        <div className="absolute left-4 top-4 catalog-hole" />
        <div className="absolute left-4 bottom-4 catalog-hole" />

        <button
          onClick={onClose}
          aria-label="Close catalog card"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-ink-500/10 hover:bg-ink-500/20 flex items-center justify-center text-ink-500 z-10"
        >
          <X size={16} />
        </button>

        <div className="pl-12 pr-12 pt-5 pb-6">
          {/* Call number, top-right corner style */}
          <div className="flex items-start justify-between mb-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-200">Card Catalog · Fiction & Nonfiction</span>
            <span className="font-mono text-xs text-rust font-bold">{callNumber}</span>
          </div>

          <div className="flex gap-5">
            <div className="w-28 shrink-0">
              <div className="aspect-[2/3] rounded-sm overflow-hidden bg-ink-200 shadow-card border border-ink-100/50">
                {cover ? (
                  <img src={cover} alt={`Cover of ${book.title}`} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-2 text-center bg-gradient-to-br from-ink-300 to-ink-500">
                    <span className="font-display text-parchment-dim text-xs">{book.title}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <h2 className="font-display text-2xl text-ink-500 leading-tight text-balance">{book.title}</h2>
              <p className="font-read italic text-ink-200 mt-1">
                by {book.authors?.length ? book.authors.join(', ') : 'Unknown author'}
              </p>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-1 mt-3 font-mono text-[11px] text-ink-300">
                {book.firstPublishYear && (<><dt className="text-ink-100">First published</dt><dd>{book.firstPublishYear}</dd></>)}
                {book.publisher && (<><dt className="text-ink-100">Publisher</dt><dd className="truncate">{book.publisher}</dd></>)}
                {book.numPagesMedian && (<><dt className="text-ink-100">Pages</dt><dd>{book.numPagesMedian}</dd></>)}
                {book.isbn && (<><dt className="text-ink-100">ISBN</dt><dd>{book.isbn}</dd></>)}
                {book.editionCount && (<><dt className="text-ink-100">Editions</dt><dd>{book.editionCount}</dd></>)}
              </dl>
            </div>
          </div>

          {/* Ink stamp for current status */}
          {status && (
            <div className="mt-4 flex justify-end">
              <div className="ink-stamp text-rust animate-stampIn font-mono text-xs font-bold uppercase">
                {status === STATUSES.WANT ? 'On Hold Shelf' : status === STATUSES.READING ? 'Checked Out' : 'Returned · Read'}
              </div>
            </div>
          )}

          <div className="mt-4">
            <h3 className="font-mono text-[10px] uppercase tracking-widest text-ink-100 mb-1.5">Annotation</h3>
            {loading ? (
              <div className="space-y-1.5">
                <div className="h-3 bg-ink-100/30 rounded animate-pulse w-full" />
                <div className="h-3 bg-ink-100/30 rounded animate-pulse w-5/6" />
                <div className="h-3 bg-ink-100/30 rounded animate-pulse w-2/3" />
              </div>
            ) : (
              <p className="font-read text-sm text-ink-400 leading-relaxed line-clamp-6">
                {detail?.description || 'No annotation is on file for this edition — the catalog card was left blank by the cataloger.'}
              </p>
            )}
          </div>

          {subjects.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {subjects.map((s) => (
                <span key={s} className="font-mono text-[10px] uppercase tracking-wide text-ink-300 border border-ink-100/60 rounded-sm px-2 py-0.5">
                  {s}
                </span>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-2 pt-4 border-t border-dashed border-ink-100/60">
            {STATUS_BUTTONS.map(({ status: s, label, icon: Icon }) => (
              <button
                key={s}
                onClick={() => setStatus(book, s)}
                className={`flex items-center gap-1.5 text-xs font-body px-3 py-2 rounded-sm border transition-colors ${
                  status === s
                    ? 'bg-ink-500 border-ink-500 text-parchment'
                    : 'border-ink-100 text-ink-300 hover:border-ink-500 hover:text-ink-500'
                }`}
              >
                <Icon size={14} /> {label}
              </button>
            ))}
            <button
              onClick={() => toggleFavorite(book)}
              aria-pressed={fav}
              className={`flex items-center gap-1.5 text-xs font-body px-3 py-2 rounded-sm border transition-colors ml-auto ${
                fav ? 'bg-rust border-rust text-parchment' : 'border-ink-100 text-ink-300 hover:border-rust hover:text-rust'
              }`}
            >
              <Heart size={14} fill={fav ? 'currentColor' : 'none'} /> Favorite
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
