import { Movie, WatchlistMovie } from './tmdb';

export type { WatchlistMovie };

const WATCHLIST_KEY = 'movie-watchlist';

export const getWatchlist = (): WatchlistMovie[] => {
  try {
    const stored = localStorage.getItem(WATCHLIST_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading watchlist:', error);
    return [];
  }
};

export const addToWatchlist = (movie: Movie): void => {
  try {
    const watchlist = getWatchlist();
    const exists = watchlist.find(item => item.id === movie.id);
    
    if (!exists) {
      const watchlistMovie: WatchlistMovie = {
        ...movie,
        watched: false,
        addedAt: new Date().toISOString(),
      };
      
      const newWatchlist = [watchlistMovie, ...watchlist];
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(newWatchlist));
    }
  } catch (error) {
    console.error('Error adding to watchlist:', error);
  }
};

export const removeFromWatchlist = (movieId: number): void => {
  try {
    const watchlist = getWatchlist();
    const filtered = watchlist.filter(movie => movie.id !== movieId);
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error removing from watchlist:', error);
  }
};

export const toggleWatched = (movieId: number): void => {
  try {
    const watchlist = getWatchlist();
    const updated = watchlist.map(movie => 
      movie.id === movieId ? { ...movie, watched: !movie.watched } : movie
    );
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error toggling watched status:', error);
  }
};

export const isInWatchlist = (movieId: number): boolean => {
  const watchlist = getWatchlist();
  return watchlist.some(movie => movie.id === movieId);
};