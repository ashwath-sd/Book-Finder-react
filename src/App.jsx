import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Home from './pages/Home';
import Browse from './pages/Browse';
import Search from './pages/Search';
import MyShelf from './pages/MyShelf';
import { ShelfProvider } from './context/ShelfContext';

export default function App() {
  return (
    <ShelfProvider>
      <div className="min-h-screen flex flex-col bg-ink-500">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/browse/:subject" element={<Browse />} />
            <Route path="/search" element={<Search />} />
            <Route path="/shelf" element={<MyShelf />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        <Toast />
      </div>
    </ShelfProvider>
  );
}
