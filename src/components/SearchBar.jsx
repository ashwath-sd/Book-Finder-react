import { useEffect, useRef, useState } from 'react';
import { Search, X, Clock } from 'lucide-react';
import { getHistory } from '../lib/storage';

export default function SearchBar({ initialValue = '', onSubmit, size = 'lg', autoFocus = false }) {
  const [value, setValue] = useState(initialValue);
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState([]);
  const inputRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => setValue(initialValue), [initialValue]);

  useEffect(() => {
    function onClickOutside(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setShowHistory(false);
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  function openHistory() {
    setHistory(getHistory());
    setShowHistory(true);
  }

  function submit(q) {
    const query = (q ?? value).trim();
    if (!query) return;
    setShowHistory(false);
    onSubmit(query);
  }

  const isLg = size === 'lg';

  return (
    <div ref={wrapRef} className="relative w-full">
      {/* Drawer label tab */}
      <div className="absolute -top-3 left-6 z-10 drawer-notch bg-brass text-ink-500 font-mono text-[10px] tracking-[0.2em] uppercase px-3 py-1 font-bold">
        Catalog Search
      </div>
      <form
        onSubmit={(e) => { e.preventDefault(); submit(); }}
        className={`flex items-center gap-2 bg-parchment-card rounded-sm border-2 border-ink-100 ${isLg ? 'p-2.5 pl-4' : 'p-1.5 pl-3'} shadow-card`}
      >
        <Search size={isLg ? 20 : 16} className="text-ink-300 shrink-0" />
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={openHistory}
          autoFocus={autoFocus}
          type="text"
          placeholder="Search by title, author, or ISBN…"
          className={`flex-1 bg-transparent outline-none text-ink-500 font-body placeholder:text-ink-100 ${isLg ? 'text-base' : 'text-sm'}`}
        />
        {value && (
          <button type="button" aria-label="Clear search" onClick={() => { setValue(''); inputRef.current?.focus(); }} className="text-ink-200 hover:text-rust transition-colors">
            <X size={16} />
          </button>
        )}
        <button
          type="submit"
          className={`bg-ink-500 hover:bg-ink-400 text-parchment font-body font-medium rounded-sm transition-colors ${isLg ? 'px-4 py-1.5 text-sm' : 'px-3 py-1 text-xs'}`}
        >
          Search
        </button>
      </form>

      {showHistory && history.length > 0 && (
        <div className="absolute top-full mt-1.5 left-0 right-0 bg-parchment-card border border-ink-100 rounded-sm shadow-card z-20 animate-drawerOpen overflow-hidden">
          <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest text-ink-200 border-b border-ink-100/40">Recent lookups</div>
          {history.map((q) => (
            <button
              key={q}
              onClick={() => { setValue(q); submit(q); }}
              className="w-full text-left px-3 py-2 text-sm text-ink-400 hover:bg-brass/15 flex items-center gap-2 font-body"
            >
              <Clock size={13} className="text-ink-100" />
              {q}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
