# The Stacks — Book Finder

A React book-discovery app styled as a library card catalog. Data comes live
from the free Open Library API (openlibrary.org/developers/api) — tens of
millions of titles, no API key required.

## Features

**Discovery**
- Live search by title, author, or ISBN with debounced results
- Browse 12 curated genre "shelves" (Fiction, Sci-Fi, Fantasy, Mystery, Romance, History, Biography, Philosophy, Poetry, Science, Children's, Horror)
- Infinite scroll on every shelf and every search — pulls in large result sets (thousands of titles) a page at a time instead of loading them all at once
- Sort by relevance, newest, or title A-Z
- Filter by language
- Recent-search history saved on device, shown as a dropdown under the search bar

**Book detail — the "catalog card"**
- Every book opens into a flipping index-card detail view with a generated Dewey-style call number, cover, authors, first-publish year, publisher, page count, ISBN, subjects, and a synopsis pulled from Open Library
- An ink "stamp" appears on the card once you've shelved a book (Checked Out / On Hold / Returned)

**Personal shelf** (all stored in localStorage, no account needed)
- Mark any book Want to Read, Reading, or Read
- Favorite books independently of reading status
- Dedicated "My Shelf" page with tabs for each status plus a combined view
- Lightweight recommendation rail: looks at the subjects of everything you've shelved and surfaces more books from your most common subject

**UI/UX polish**
- Fully responsive grid (2 columns on mobile up to 6 on desktop)
- Skeleton loading states for covers and shelf rows
- Toast confirmations styled as catalog stamps
- Empty states with guidance instead of blank screens
- Keyboard-accessible modal (Esc to close, focus-visible outlines throughout)
- Respects prefers-reduced-motion

## Tech stack

- React 18 + Vite
- React Router for client-side routing (/, /browse/:subject, /search, /shelf)
- Tailwind CSS with a custom design-token theme (ink navy, brass, rust, sage)
- lucide-react for icons
- No backend — all data from Open Library's public REST API, all shelving state in localStorage

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/     Reusable UI: SearchBar, BookCard, BookGrid, CatalogCardModal, Navbar, Footer, Toast, etc.
  context/        ShelfContext — global shelving state + toasts
  lib/            openLibrary.js (API client), storage.js (localStorage), callNumber.js
  pages/          Home, Browse, Search, MyShelf
```

## Notes

- Open Library's API is public and rate-limit friendly, but it's a third-party
  service — if it's briefly down, search and browse will show empty states
  rather than crash.
- Cover images are only as available as Open Library's own cover database;
  books without a cover fall back to a styled spine with the title.
