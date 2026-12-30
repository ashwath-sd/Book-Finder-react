import { useEffect, useRef, useCallback } from 'react';
import BookCard from './BookCard';
import { ShelfRowSkeleton } from './Skeleton';
import EmptyState from './EmptyState';

export default function BookGrid({ books, loading, hasMore, onLoadMore, onOpen, emptyTitle, emptyHint }) {
  const sentinelRef = useRef(null);

  const handleObserve = useCallback((node) => {
    if (!node || !hasMore || loading) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) onLoadMore();
    }, { rootMargin: '600px' });
    observer.observe(node);
    return observer;
  }, [hasMore, loading, onLoadMore]);

  useEffect(() => {
    const observer = handleObserve(sentinelRef.current);
    return () => observer?.disconnect();
  }, [handleObserve]);

  if (!loading && books.length === 0) {
    return <EmptyState title={emptyTitle || 'No books on this shelf yet'} hint={emptyHint} />;
  }

  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-8">
        {books.map((book) => (
          <BookCard key={book.key} book={book} onOpen={onOpen} />
        ))}
      </div>

      {loading && (
        <div className="mt-8">
          <ShelfRowSkeleton count={books.length === 0 ? 12 : 6} />
        </div>
      )}

      <div ref={sentinelRef} className="h-4" />

      {!loading && !hasMore && books.length > 0 && (
        <div className="text-center py-10 font-mono text-[11px] tracking-widest uppercase text-ink-100">
          — end of drawer —
        </div>
      )}
    </div>
  );
}
