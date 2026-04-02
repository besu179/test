import { useParams, Link, useNavigate } from 'react-router-dom';
import { mockCinemas, mockMovies } from '../data/mockData';
import { Clock, Tag, ArrowLeft } from 'lucide-react';
import './Cinemas.css';

export default function CinemaDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const cinemaId = parseInt(id);
  
  const cinema = mockCinemas.find(c => c.id === cinemaId);
  const movies = mockMovies[cinemaId] || [];

  if (!cinema) {
    return <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>Cinema not found</div>;
  }

  return (
    <div className="page-animate">
      <button onClick={() => navigate(-1)} className="btn btn-secondary" style={{ marginBottom: '1.5rem', display: 'inline-flex', gap: '0.5rem' }}>
        <ArrowLeft size={18} /> Back
      </button>

      <div className="section-header" style={{ textAlign: 'left', display: 'flex', alignItems: 'flex-end', gap: '1rem', flexWrap: 'wrap' }}>
        <img src={cinema.image} alt={cinema.name} style={{ width: '100px', height: '100px', borderRadius: '1rem', objectFit: 'cover' }} />
        <div>
          <h2>{cinema.name}</h2>
          <p className="text-muted">Now Showing</p>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
        {movies.map(movie => (
          <div key={movie.id} className="card glass">
            <div className="card-image-wrap poster">
              <img src={movie.poster} alt={movie.title} className="card-image" />
              {movie.tags && movie.tags.length > 0 && (
                <div className="tags-container">
                  {movie.tags.map(tag => (
                    <span key={tag} className="badge" style={{ backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>{tag}</span>
                  ))}
                </div>
              )}
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: '1.1rem' }}>{movie.title}</h3>
              <p className="card-meta" style={{ marginBottom: '0.25rem' }}>
                <Clock size={14} />
                {movie.duration}
              </p>
              <p className="card-meta">
                <Tag size={14} />
                {movie.genre}
              </p>
              <Link to={`/cinemas/${cinema.id}/movies/${movie.id}`} className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
                View Showtimes
              </Link>
            </div>
          </div>
        ))}
        {movies.length === 0 && (
          <div className="text-muted" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem' }}>
            No movies currently scheduled for this cinema.
          </div>
        )}
      </div>
    </div>
  );
}
