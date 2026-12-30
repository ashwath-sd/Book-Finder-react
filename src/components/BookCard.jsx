import { Heart, BookMarked } from 'lucide-react';
import { coverUrl } from '../lib/openLibrary';
import { useShelf } from '../context/ShelfContext';

export default function BookCard({ book, onOpen }) {
  const { getStatus, isFavorite, toggleFavorite } = useShelf();
  const cover = coverUrl(book.coverId, 'M');
  const status = getStatus(book.key);
  const fav = isFavorite(book.key);

  return (
    <div className="group relative">
      <button
        onClick={() => onOpen(book)}
        className="block w-full text-left"
        aria-label={`Open catalog card for ${book.title}`}
      >
        <div className="relative aspect-[2/3] rounded-sm overflow-hidden bg-ink-200 border border-ink-100/70 shadow-card transition-transform duration-200 group-hover:-translate-y-1.5">
          {cover ? (
            <img
              src={cover}
              alt={`Cover of ${book.title}`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-3 text-center bg-gradient-to-br from-ink-300 to-ink-500">
              <span className="font-display text-parchment-dim text-sm leading-snug">{book.title}</span>
            </div>
          )}

          {status && (
            <div className="absolute top-1.5 left-1.5 bg-brass text-ink-500 text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm shadow">
              {status}
            </div>
          )}

          <button
            onClick={(e) => { e.stopPropagation(); toggleFavorite(book); }}
            aria-pressed={fav}
            aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
            className={`absolute top-1.5 right-1.5 w-7 h-7 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors ${fav ? 'bg-rust text-parchment' : 'bg-ink-500/60 text-parchment-dim opacity-0 group-hover:opacity-100'}`}
          >
            <Heart size={14} fill={fav ? 'currentColor' : 'none'} />
          </button>

          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-600/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-2">
            <span className="text-[10px] font-mono text-parchment-dim tracking-wide flex items-center gap-1">
              <BookMarked size={11} /> View card
            </span>
          </div>
        </div>

        <h3 className="font-display text-parchment text-sm mt-2 leading-snug line-clamp-2">{book.title}</h3>
        <p className="text-slateink text-xs font-body mt-0.5 line-clamp-1">
          {book.authors?.[0] || 'Unknown author'}{book.firstPublishYear ? ` · ${book.firstPublishYear}` : ''}
        </p>
      </button>
    </div>
  );
}
