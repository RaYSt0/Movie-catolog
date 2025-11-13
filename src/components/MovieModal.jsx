import { motion, AnimatePresence } from 'framer-motion';
import '../styles/components/MovieModal.css';

export default function MovieModal({ movie, onClose, onToggleFavorite, isFavorite }) {
  if (!movie) return null;
  const MotionOverlay = motion.div;
  const MotionContent = motion.div;
  const favoriteActive = isFavorite ? isFavorite(movie.id) : false;

  const handleFavorite = (event) => {
    event.stopPropagation();
    onToggleFavorite?.(movie.id);
  };

  return (
    <AnimatePresence>
      <MotionOverlay
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <MotionContent
          className="modal-content"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.8 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="modal-content__close" onClick={onClose}>
            ×
          </button>
          <img
            src={movie.poster}
            alt={movie.title}
            className="modal-content__poster"
          />
          <div className="modal-content__info">
            <div className="modal-content__header">
              <h2 className="modal-content__title">
                {movie.title} ({movie.year})
              </h2>
              {onToggleFavorite && (
                <button
                  type="button"
                  className={`modal-content__favorite ${favoriteActive ? 'modal-content__favorite--active' : ''}`}
                  onClick={handleFavorite}
                  aria-pressed={favoriteActive}
                >
                  {favoriteActive ? '★ В избранном' : '☆ В избранное'}
                </button>
              )}
            </div>
            <div className="modal-content__meta">
              <span><strong>Жанр:</strong> {movie.genre}</span>
              <span><strong>Режиссёр:</strong> {movie.director}</span>
            </div>
            <div className="modal-content__rating">
              Рейтинг: {movie.rating}
            </div>
            <p className="modal-content__description">{movie.description}</p>
          </div>
        </MotionContent>
      </MotionOverlay>
    </AnimatePresence>
  );
}
