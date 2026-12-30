import { BookX, SearchX } from 'lucide-react';

export default function EmptyState({ icon = 'search', title, hint }) {
  const Icon = icon === 'shelf' ? BookX : SearchX;
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-6">
      <div className="w-16 h-16 rounded-full border-2 border-dashed border-ink-100 flex items-center justify-center mb-4">
        <Icon size={26} className="text-slateink" />
      </div>
      <h3 className="font-display text-xl text-parchment mb-1">{title}</h3>
      {hint && <p className="text-slateink font-body text-sm max-w-sm">{hint}</p>}
    </div>
  );
}
