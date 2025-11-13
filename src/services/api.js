import axios from 'axios';

const API_URL = 'http://localhost:3001/movies';
const TMDB_API_URL = 'https://api.themoviedb.org/3/movie/';
const TMDB_IMAGE_URL = 'https://image.tmdb.org/t/p/w500';
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const posterCache = new Map();

const enrichMovie = async (movie) => {
  if (!TMDB_API_KEY || !movie.tmdbId) {
    return movie;
  }

  if (posterCache.has(movie.tmdbId)) {
    const cached = posterCache.get(movie.tmdbId);
    return {
      ...movie,
      poster: cached.poster ?? movie.poster,
      rating: cached.rating ?? movie.rating,
      description: cached.description ?? movie.description
    };
  }

  try {
    const { data } = await axios.get(`${TMDB_API_URL}${movie.tmdbId}`, {
      params: {
        api_key: TMDB_API_KEY,
        language: 'ru-RU'
      }
    });

    const poster = data.poster_path ? `${TMDB_IMAGE_URL}${data.poster_path}` : movie.poster;
    const rating = data.vote_average ? Number(data.vote_average.toFixed(1)) : movie.rating;
    const description = data.overview?.trim() ? data.overview : movie.description;

    const cachedPayload = { poster, rating, description };
    posterCache.set(movie.tmdbId, cachedPayload);

    return {
      ...movie,
      poster,
      rating,
      description
    };
  } catch {
    posterCache.set(movie.tmdbId, {
      poster: movie.poster,
      rating: movie.rating,
      description: movie.description
    });
    return movie;
  }
};

export const MOVIES_PER_PAGE = 6;

export const fetchMovies = async ({ search = '', page = 1, limit = MOVIES_PER_PAGE } = {}) => {
  try {
    const response = await axios.get(API_URL, {
      params: {
        _page: page,
        _limit: limit,
        _sort: 'title',
        title_like: search || undefined
      }
    });

    const totalCount = Number(response.headers['x-total-count'] ?? response.data.length ?? 0);
    const movies = await Promise.all(response.data.map((movie) => enrichMovie(movie)));

    return { movies, totalCount };
  } catch {
    throw new Error('Не удалось загрузить фильмы. Попробуйте позже.');
  }
};