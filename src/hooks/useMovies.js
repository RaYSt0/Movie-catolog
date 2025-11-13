import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchMovies, MOVIES_PER_PAGE } from '../services/api';

export const useMovies = (search = '') => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const normalizedSearch = useMemo(() => search.trim(), [search]);

  useEffect(() => {
    setMovies([]);
    setPage(1);
    setHasMore(true);
  }, [normalizedSearch]);

  useEffect(() => {
    let isActive = true;

    const loadMovies = async () => {
      setLoading(true);
      setError(null);

      try {
        const { movies: nextMovies, totalCount } = await fetchMovies({
          search: normalizedSearch,
          page,
          limit: MOVIES_PER_PAGE
        });

        if (!isActive) {
          return;
        }

        setMovies((prev) => (page === 1 ? nextMovies : [...prev, ...nextMovies]));
        setHasMore(page * MOVIES_PER_PAGE < totalCount);
      } catch (err) {
        if (isActive) {
          setError(err.message);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadMovies();

    return () => {
      isActive = false;
    };
  }, [normalizedSearch, page]);

  const loadMore = useCallback(() => {
    setPage((prev) => (hasMore ? prev + 1 : prev));
  }, [hasMore]);

  return {
    movies,
    loading,
    error,
    hasMore,
    loadMore
  };
};
