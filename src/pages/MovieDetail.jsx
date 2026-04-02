import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import clsx from 'clsx';
import { mockCinemas, mockMovies, mockShowtimes } from '../data/mockData';
import { ArrowLeft, MapPin, Calendar, Clock, Ticket } from 'lucide-react';
import SeatMap from '../components/SeatMap';
import './MovieDetail.css';

export default function MovieDetail() {
  const { cinemaId, id } = useParams();
  const navigate = useNavigate();
  const cinemaIdNum = parseInt(cinemaId);
  const movieId = parseInt(id);

  const cinema = mockCinemas.find(c => c.id === cinemaIdNum);
  const movies = mockMovies[cinemaIdNum] || [];
  const movie = movies.find(m => m.id === movieId);
  const showtimesList = mockShowtimes[movieId] || [];

  const [selectedShowtime, setSelectedShowtime] = useState(
    showtimesList.length > 0 ? showtimesList[0] : null
  );

  if (!cinema || !movie) {
    return <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>Movie or Cinema not found</div>;
  }

  return (
    <div className="page-animate">
      <button onClick={() => navigate(-1)} className="btn btn-secondary" style={{ marginBottom: '1.5rem', display: 'inline-flex', gap: '0.5rem' }}>
        <ArrowLeft size={18} /> Back
      </button>

      <div className="movie-header">
        <div className="movie-poster-wrap">
          <img src={movie.poster} alt={movie.title} className="movie-poster-img" />
        </div>
        <div className="movie-info-wrap">
          <h2>{movie.title}</h2>
          <p className="text-muted" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0.5rem 0' }}>
            <MapPin size={16} /> {cinema.name}
          </p>
          <div className="movie-meta-tags">
            <span className="badge" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>{movie.duration}</span>
            <span className="badge" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>{movie.genre}</span>
          </div>
        </div>
      </div>

      <div className="showtimes-section">
        <h3>Select Showtime</h3>
        {showtimesList.length === 0 ? (
          <p className="text-muted">No showtimes available.</p>
        ) : (
          <div className="showtimes-flex">
            {showtimesList.map(st => {
              const isSoldOut = st.bookedSeats >= st.totalSeats;
              return (
                <button
                  key={st.id}
                  className={clsx('showtime-btn', {
                    active: selectedShowtime?.id === st.id,
                    'sold-out': isSoldOut,
                  })}
                  onClick={() => !isSoldOut && setSelectedShowtime(st)}
                  disabled={isSoldOut}
                  aria-pressed={selectedShowtime?.id === st.id}
                >
                  <div className="st-time"><Clock size={14}/> {st.time}</div>
                  <div className="st-date"><Calendar size={14}/> {st.date}</div>
                  <div className="st-hall"><Ticket size={14}/> {st.hall}{isSoldOut ? ' · Sold Out' : ''}</div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {selectedShowtime && (
        <div className="seat-map-section">
          <h3>Seat Availability - {selectedShowtime.hall}</h3>
          <SeatMap showtime={selectedShowtime} />
        </div>
      )}
    </div>
  );
}
