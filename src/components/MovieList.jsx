import MovieCard from './MovieCard';

export default function MovieList({
  movies,
  onSelect,
  onToggleFavorite,
  isFavorite
}) {
  if (!movies.length) {
    return null;
  }

  return (
    <section className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onClick={onSelect}
          onToggleFavorite={onToggleFavorite}
          isFavorite={isFavorite ? isFavorite(movie.id) : false}
        />
      ))}
    </section>
  );
}

