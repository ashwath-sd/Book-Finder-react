import { ArrowDownAZ, Sparkles, CalendarClock } from 'lucide-react';

const SORTS = [
  { value: '', label: 'Relevance', icon: Sparkles },
  { value: 'new', label: 'Newest', icon: CalendarClock },
  { value: 'title', label: 'Title A–Z', icon: ArrowDownAZ },
];

const LANGUAGES = [
  { value: '', label: 'Any language' },
  { value: 'eng', label: 'English' },
  { value: 'fre', label: 'French' },
  { value: 'ger', label: 'German' },
  { value: 'spa', label: 'Spanish' },
  { value: 'jpn', label: 'Japanese' },
];

export default function FilterBar({ sort, setSort, language, setLanguage, resultCount }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-y border-ink-100/60">
      <div className="flex items-center gap-1.5">
        {SORTS.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            onClick={() => setSort(value)}
            className={`flex items-center gap-1.5 text-xs font-body px-2.5 py-1.5 rounded-sm transition-colors ${
              sort === value ? 'bg-ink-200 text-brass' : 'text-slateink hover:text-parchment'
            }`}
          >
            <Icon size={13} /> {label}
          </button>
        ))}
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-ink-200 border border-ink-100 text-xs font-body text-parchment-dim rounded-sm px-2 py-1.5 outline-none"
        >
          {LANGUAGES.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
        </select>
      </div>
      {typeof resultCount === 'number' && (
        <span className="font-mono text-[11px] text-ink-100 tracking-wide">
          {resultCount.toLocaleString()} entries found
        </span>
      )}
    </div>
  );
}
