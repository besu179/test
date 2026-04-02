export const mockCinemas = [
  { id: 1, name: "Century Cinema", location: "Addis Ababa", distance: "2.5 km", image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&q=80&w=800" },
  { id: 2, name: "Edna Mall Cinema", location: "Bole, Addis Ababa", distance: "3.2 km", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=800" },
  { id: 3, name: "Gast Cinema", location: "CMC, Addis Ababa", distance: "5.1 km", image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=800" },
  { id: 4, name: "Alem Cinema", location: "Bole, Addis Ababa", distance: "4.8 km", image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=800" },
  { id: 5, name: "Biresh Cinema", location: "Piassa, Addis Ababa", distance: "7.0 km", image: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?auto=format&fit=crop&q=80&w=800" }
];

export const mockMovies = {
  1: [
    { id: 101, title: "Dune: Part Two", duration: "166 min", genre: "Sci-Fi / Adventure", poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=400", tags: ['Trending'] },
    { id: 102, title: "Godzilla x Kong", duration: "115 min", genre: "Action / Sci-Fi", poster: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=400", tags: [] },
  ],
  2: [
    { id: 101, title: "Dune: Part Two", duration: "166 min", genre: "Sci-Fi / Adventure", poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=400", tags: ['Trending'] },
    { id: 103, title: "Kung Fu Panda 4", duration: "94 min", genre: "Animation / Comedy", poster: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?auto=format&fit=crop&q=80&w=400", tags: ['Family'] },
  ],
  3: [
    { id: 104, title: "Ghostbusters: Frozen Empire", duration: "116 min", genre: "Comedy / Fantasy", poster: "https://images.unsplash.com/photo-1604085572504-a392ddf0d86a?auto=format&fit=crop&q=80&w=400", tags: [] },
    { id: 101, title: "Dune: Part Two", duration: "166 min", genre: "Sci-Fi", poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=400", tags: [] },
  ],
  4: [
    { id: 102, title: "Godzilla x Kong", duration: "115 min", genre: "Action", poster: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=400", tags: [] }
  ],
  5: [
    { id: 103, title: "Kung Fu Panda 4", duration: "94 min", genre: "Children", poster: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?auto=format&fit=crop&q=80&w=400", tags: [] }
  ]
};

export const mockShowtimes = {
  101: [
    { id: 's1', date: '2026-04-03', time: '14:30', hall: 'Hall 1', totalSeats: 60, bookedSeats: 25 },
    { id: 's2', date: '2026-04-03', time: '18:15', hall: 'VIP Hall', totalSeats: 30, bookedSeats: 28 },
    { id: 's3', date: '2026-04-04', time: '20:00', hall: 'Hall 2', totalSeats: 80, bookedSeats: 80 }, // Sold out
  ],
  102: [
    { id: 's4', date: '2026-04-03', time: '16:00', hall: 'Hall 3', totalSeats: 50, bookedSeats: 10 }
  ],
  103: [
    { id: 's5', date: '2026-04-03', time: '10:00', hall: 'Kids Hall', totalSeats: 40, bookedSeats: 38 },
    { id: 's7', date: '2026-04-04', time: '11:00', hall: 'Kids Hall', totalSeats: 40, bookedSeats: 12 }
  ],
  104: [
    { id: 's6', date: '2026-04-03', time: '21:00', hall: 'Hall 1', totalSeats: 60, bookedSeats: 5 }
  ]
};
