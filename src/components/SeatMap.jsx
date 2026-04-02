export default function SeatMap({ showtime }) {
  const { totalSeats, bookedSeats } = showtime;
  
  const generateSeats = () => {
    let seats = [];
    for (let i = 0; i < totalSeats; i++) {
        const isBooked = i < bookedSeats;
        seats.push({ id: `seat-${i}`, isBooked });
    }
    return seats;
  };

  const seats = generateSeats();
  const isSoldOut = totalSeats === bookedSeats;

  return (
    <div className="seat-map-container glass">
      <div className="screen-indicator">Screen</div>
      {isSoldOut && <div className="sold-out-banner">Sold Out</div>}
      <div className="seats-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(20px, 24px))',
        justifyContent: 'center',
        gap: '0.5rem',
        margin: '2rem 0'
      }}>
        {seats.map(seat => (
          <div 
             key={seat.id} 
             className={`seat-icon ${seat.isBooked ? 'booked' : 'available'}`}
             title={seat.isBooked ? 'Booked' : 'Available'}
          ></div>
        ))}
      </div>

      <div className="seat-legend">
        <div className="legend-item"><div className="seat-icon available sm"></div> Available</div>
        <div className="legend-item"><div className="seat-icon booked sm"></div> Booked</div>
        <div className="legend-item">
          <strong>{totalSeats - bookedSeats}</strong> / {totalSeats} seats left
        </div>
      </div>
    </div>
  );
}
