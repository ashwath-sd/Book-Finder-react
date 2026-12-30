import { NavLink, useNavigate } from 'react-router-dom';
import { Library, BookMarked, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `font-mono text-xs uppercase tracking-widest px-3 py-2 rounded-sm transition-colors ${
      isActive ? 'text-brass' : 'text-parchment-dim hover:text-parchment'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-ink-500/95 backdrop-blur border-b border-ink-100/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 shrink-0"
          aria-label="The Stacks — home"
        >
          <div className="w-8 h-8 rounded-sm bg-brass flex items-center justify-center">
            <Library size={17} className="text-ink-500" />
          </div>
          <span className="font-display text-lg text-parchment tracking-tight">The Stacks</span>
        </button>

        <nav className="hidden sm:flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>Browse</NavLink>
          <NavLink to="/search" className={linkClass}>Search</NavLink>
          <NavLink to="/shelf" className={linkClass}>My Shelf</NavLink>
        </nav>

        <button
          className="sm:hidden text-parchment"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="sm:hidden flex flex-col px-4 pb-3 gap-1 animate-drawerOpen">
          <NavLink to="/" end className={linkClass} onClick={() => setOpen(false)}>Browse</NavLink>
          <NavLink to="/search" className={linkClass} onClick={() => setOpen(false)}>Search</NavLink>
          <NavLink to="/shelf" className={linkClass} onClick={() => setOpen(false)}><BookMarked size={12} className="inline mr-1 -mt-0.5" />My Shelf</NavLink>
        </nav>
      )}
    </header>
  );
}
