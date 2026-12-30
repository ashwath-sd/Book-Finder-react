import { useShelf } from '../context/ShelfContext';

const TONES = {
  brass: 'border-brass text-brass',
  rust: 'border-rust text-rust-light',
  sage: 'border-sage text-sage-light',
};

export default function Toast() {
  const { toast } = useShelf();
  if (!toast) return null;
  return (
    <div
      key={toast.id}
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[100] animate-drawerOpen"
      role="status"
      aria-live="polite"
    >
      <div className={`catalog-paper text-ink-500 px-5 py-2.5 rounded-sm border-l-4 ${TONES[toast.tone] || TONES.brass} font-body text-sm shadow-card flex items-center gap-2`}>
        <span className="font-mono text-[10px] tracking-widest uppercase text-ink-100">Catalog</span>
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
