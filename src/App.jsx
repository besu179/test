import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Cinemas from './pages/Cinemas';
import CinemaDetail from './pages/CinemaDetail';
import MovieDetail from './pages/MovieDetail';
import './App.css';

function NotFound() {
  return (
    <div style={{ padding: '4rem 1rem', textAlign: 'center' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>404</h2>
      <p className="text-muted">Page not found.</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Header />
      <main className="container main-content">
        <Routes>
          <Route path="/" element={<Cinemas />} />
          <Route path="/cinemas/:id/movies" element={<CinemaDetail />} />
          <Route path="/cinemas/:cinemaId/movies/:id" element={<MovieDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <p>&copy; 2026 CineBook. Centralized Cinema Platform.</p>
      </footer>
    </Router>
  );
}

export default App;
