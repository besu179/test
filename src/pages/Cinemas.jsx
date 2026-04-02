import { mockCinemas } from '../data/mockData';
import { MapPin, Navigation } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Cinemas.css';

export default function Cinemas() {
  return (
    <div className="page-animate">
      <div className="section-header">
        <h2>Discover Cinemas</h2>
        <p className="text-muted">Find the best viewing experience near you</p>
      </div>

      <div className="grid">
        {mockCinemas.map(cinema => (
          <div key={cinema.id} className="card glass">
            <div className="card-image-wrap">
              <img src={cinema.image} alt={cinema.name} className="card-image" />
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
    </div>
  );
}
