import { useEffect, useMemo, useRef, useState } from 'react';
import { useMovies } from './hooks/useMovies';
import { useFavorites } from './hooks/useFavorites';
import SearchBar from './components/SearchBar';
import MovieList from './components/MovieList';
import MovieModal from './components/MovieModal';
import LoadingSpinner from './components/LoadingSpinner';
import './styles/globals.css';
import './styles/layout/MovieGrid.css';
import './styles/layout/AppLayout.css';

export default function App() {
  const [search, setSearch] = useState('');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const { movies, loading, error, hasMore, loadMore } = useMovies(search);
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const [selectedMovie, setSelectedMovie] = useState(null);
  const loadMoreRef = useRef(null);

  const visibleMovies = useMemo(() => {
    if (!showFavoritesOnly) {
      return movies;
    }

    return movies.filter((movie) => isFavorite(movie.id));
  }, [movies, showFavoritesOnly, isFavorite]);

  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!sentinel || !hasMore) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !loading) {
          loadMore();
        }
      },
      {
        rootMargin: '200px 0px',
        threshold: 0
      }
    );

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
    };
  }, [loadMore, loading, hasMore, visibleMovies.length]);

  const isInitialLoading = loading && movies.length === 0;
  const showEmptyState = !loading && !error && visibleMovies.length === 0;
  const emptyMessage = showFavoritesOnly
    ? 'В избранном пока пусто — отметьте фильмы звездочкой.'
    : 'Фильмы не найдены';

  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="app-header__branding">
          <h1 className="app-header__title">Movie Catalog</h1>
          <p className="app-header__subtitle">
            Подборка фильмов с быстрым поиском и описаниями
          </p>
        </div>
        <div className="app-header__search">
          <SearchBar value={search} onChange={setSearch} />
          <button
            type="button"
            className={`favorites-toggle ${showFavoritesOnly ? 'favorites-toggle--active' : ''}`}
            onClick={() => setShowFavoritesOnly((prev) => !prev)}
          >
            {showFavoritesOnly ? 'Показать все фильмы' : `Избранные (${favorites.length})`}
          </button>
        </div>
      </header>

      <main className="app-main">
        {error && <p className="app-message app-message--error">{error}</p>}
        {isInitialLoading && <LoadingSpinner />}
        {showEmptyState && <p className="app-message">{emptyMessage}</p>}

        <MovieList
          movies={visibleMovies}
          onSelect={setSelectedMovie}
          onToggleFavorite={toggleFavorite}
          isFavorite={isFavorite}
        />

        <div ref={loadMoreRef} className="load-more-sentinel" aria-hidden="true" />

        {loading && movies.length > 0 && <LoadingSpinner />}

        {hasMore && !loading && (
          <button type="button" className="load-more-button" onClick={loadMore}>
            Загрузить ещё
          </button>
        )}
      </main>

      <footer className="app-footer">
        <p>© {new Date().getFullYear()} Movie Catalog. Сделал Сенаторов Тимур.</p>
      </footer>

      <MovieModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
        onToggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
      />
    </div>
  );
}
