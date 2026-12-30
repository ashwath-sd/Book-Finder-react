import { FEATURED_SHELVES } from '../lib/openLibrary';

export default function SubjectPills({ active, onSelect }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-none" style={{ scrollbarWidth: 'thin' }}>
      {FEATURED_SHELVES.map((s) => (
        <button
          key={s.subject}
          onClick={() => onSelect(s)}
          className={`shrink-0 font-mono text-xs uppercase tracking-wider px-3 py-1.5 rounded-sm border transition-colors ${
            active?.subject === s.subject
              ? 'bg-brass border-brass text-ink-500 font-bold'
              : 'border-ink-100 text-parchment-dim hover:border-brass hover:text-brass'
          }`}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}
