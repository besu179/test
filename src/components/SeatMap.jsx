import { useMemo, useState } from 'react';
import clsx from 'clsx';

export default function SeatMap({ showtime }) {
  const { totalSeats, bookedSeats } = showtime;
  const [selected, setSelected] = useState(new Set());

  const seats = useMemo(() => {
    const arr = [];
    for (let i = 0; i < totalSeats; i++) {
      arr.push({ id: `seat-${i}`, isBooked: i < bookedSeats });
    }
    return arr;
  }, [totalSeats, bookedSeats]);

  const isSoldOut = totalSeats === bookedSeats;

  const toggleSeat = (seatId) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(seatId) ? next.delete(seatId) : next.add(seatId);
      return next;
    });
  };

  return (
    <div className="seat-map-container glass">
      <div className="screen-indicator">Screen</div>
      {isSoldOut && <div className="sold-out-banner">Sold Out</div>}
      <div className="seats-grid">
        {seats.map(seat => (
          <button
            key={seat.id}
            className={clsx('seat-icon', {
              booked: seat.isBooked,
              available: !seat.isBooked && !selected.has(seat.id),
              selected: selected.has(seat.id),
            })}
            title={seat.isBooked ? 'Booked' : selected.has(seat.id) ? 'Selected' : 'Available'}
            disabled={seat.isBooked}
            onClick={() => !seat.isBooked && toggleSeat(seat.id)}
            aria-label={seat.isBooked ? 'Booked seat' : selected.has(seat.id) ? 'Selected seat, click to deselect' : 'Available seat, click to select'}
            aria-pressed={selected.has(seat.id)}
          />
        ))}
      </div>

      <div className="seat-legend">
        <div className="legend-item"><div className="seat-icon available sm" aria-hidden="true" /> Available</div>
        <div className="legend-item"><div className="seat-icon selected sm" aria-hidden="true" /> Selected</div>
        <div className="legend-item"><div className="seat-icon booked sm" aria-hidden="true" /> Booked</div>
        <div className="legend-item">
          <strong>{totalSeats - bookedSeats}</strong> / {totalSeats} seats left
        </div>
        {selected.size > 0 && (
          <div className="legend-item selected-count">
            {selected.size} seat{selected.size > 1 ? 's' : ''} selected
          </div>
        )}
      </div>

      {selected.size > 0 && !isSoldOut && (
        <button className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
          Book {selected.size} Seat{selected.size > 1 ? 's' : ''}
        </button>
      )}
    </div>
  );
}
