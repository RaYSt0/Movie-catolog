import { motion } from 'framer-motion';
import '../styles/components/MovieCard.css';

export default function MovieCard({ movie, onClick, onToggleFavorite, isFavorite }) {
  const MotionArticle = motion.article;
  const MotionImage = motion.img;

  const handleFavoriteClick = (event) => {
    event.stopPropagation();
    onToggleFavorite?.(movie.id);
  };

  return (
    <MotionArticle
      className="movie-card"
      onClick={() => onClick(movie)}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      layout
    >
      <button
        type="button"
        className={`movie-card__favorite ${isFavorite ? 'movie-card__favorite--active' : ''}`}
        onClick={handleFavoriteClick}
        aria-pressed={isFavorite}
        aria-label={isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
      >
        {isFavorite ? '★' : '☆'}
      </button>
      <MotionImage
        src={movie.poster}
        alt={movie.title}
        className="movie-card__poster"
        layout="position"
      />
      <div className="movie-card__info">
        <h3 className="movie-card__title">{movie.title}</h3>
        <p className="movie-card__year">{movie.year}</p>
      </div>
    </MotionArticle>
  );
}
