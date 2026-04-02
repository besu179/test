import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Cinemas from './pages/Cinemas';
import CinemaDetail from './pages/CinemaDetail';
import MovieDetail from './pages/MovieDetail';

function App() {
  return (
    <Router>
      <Header />
      <main className="container" style={{ padding: '2rem 1rem', flex: 1 }}>
        <Routes>
          <Route path="/" element={<Cinemas />} />
          <Route path="/cinemas/:id/movies" element={<CinemaDetail />} />
          <Route path="/cinemas/:cinemaId/movies/:id" element={<MovieDetail />} />
        </Routes>
      </main>
      <footer style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-color)', marginTop: 'auto' }}>
        <p>&copy; 2026 CineBook. Centralized Cinema Platform.</p>
      </footer>
    </Router>
  );
}

export default App;
