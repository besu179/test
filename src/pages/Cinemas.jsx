import { useState } from 'react';
import { mockCinemas } from '../data/mockData';
import { MapPin, Navigation, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Cinemas.css';

export default function Cinemas() {
  const [query, setQuery] = useState('');

  const filtered = mockCinemas.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.location.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="page-animate">
      <div className="section-header">
        <h2>Discover Cinemas</h2>
        <p className="text-muted">Find the best viewing experience near you</p>
      </div>

      <div className="search-bar">
        <Search size={18} className="search-icon" aria-hidden="true" />
        <input
          type="search"
          placeholder="Search by name or location..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="search-input"
          aria-label="Search cinemas"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted" style={{ textAlign: 'center', padding: '3rem' }}>No cinemas match your search.</p>
      ) : (
        <div className="grid">
          {filtered.map(cinema => (
            <div key={cinema.id} className="card glass">
              <div className="card-image-wrap">
                <img src={cinema.image} alt={cinema.name} className="card-image" loading="lazy" />
                <div className="badge floating-badge">
                  <Navigation size={14} />
                  {cinema.distance}
                </div>
              </div>
              <div className="card-content">
                <h3>{cinema.name}</h3>
                <p className="card-meta">
                  <MapPin size={16} />
                  {cinema.location}
                </p>
                <Link to={`/cinemas/${cinema.id}/movies`} className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
                  View Movies
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
