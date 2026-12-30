export default function Footer() {
  return (
    <footer className="border-t border-ink-100/40 mt-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-[11px] text-ink-100 tracking-wide text-center sm:text-left">
          The Stacks — a card catalog for the open web. Book data courtesy of the{' '}
          <a href="https://openlibrary.org" target="_blank" rel="noreferrer" className="text-brass hover:underline">
            Open Library
          </a> API.
        </p>
        <p className="font-mono text-[11px] text-ink-100 tracking-wide">No account required · Shelves stay on this device</p>
      </div>
    </footer>
  );
}
