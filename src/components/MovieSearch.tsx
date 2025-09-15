import { useState, useEffect } from 'react';
import { Search, Film } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MovieCard } from './MovieCard';
import { Movie, searchMovies, getPopularMovies } from '@/lib/tmdb';

interface MovieSearchProps {
  onWatchlistUpdate?: () => void;
}

export const MovieSearch = ({ onWatchlistUpdate }: MovieSearchProps) => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showPopular, setShowPopular] = useState(true);

  useEffect(() => {
    // Load popular movies on component mount
    loadPopularMovies();
  }, []);

  const loadPopularMovies = async () => {
    setIsLoading(true);
    try {
      const popular = await getPopularMovies();
      setMovies(popular);
      setShowPopular(true);
    } catch (error) {
      console.error('Error loading popular movies:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!query.trim()) {
      loadPopularMovies();
      return;
    }

    setIsLoading(true);
    setShowPopular(false);
    try {
      const results = await searchMovies(query);
      setMovies(results);
    } catch (error) {
      console.error('Error searching movies:', error);
      setMovies([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const clearSearch = () => {
    setQuery('');
    loadPopularMovies();
  };

  return (
    <div className="space-y-6">
      <Card className="cinema-card">
        <CardHeader className="pb-4">
          <CardTitle className="font-display text-2xl text-cinema-gold flex items-center gap-2">
            <Film className="w-6 h-6" />
            Discover Movies
          </CardTitle>
          <CardDescription className="text-cinema-light">
            Search for movies and add them to your watchlist
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cinema-light" />
              <Input
                placeholder="Search for movies..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pl-10 bg-input border-border text-foreground placeholder:text-cinema-light"
              />
            </div>
            <Button
              variant="cinema"
              onClick={handleSearch}
              disabled={isLoading}
            >
              Search
            </Button>
            {!showPopular && (
              <Button
                variant="cinemaGhost"
                onClick={clearSearch}
              >
                Clear
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="font-display text-xl text-foreground">
          {showPopular ? 'Popular Movies' : `Search Results ${query ? `for "${query}"` : ''}`}
        </h2>
        
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="cinema-card animate-pulse">
                <div className="bg-cinema-dark h-[300px] rounded-t-lg" />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-cinema-dark rounded" />
                  <div className="h-3 bg-cinema-dark rounded w-20" />
                  <div className="h-3 bg-cinema-dark rounded" />
                  <div className="h-3 bg-cinema-dark rounded w-3/4" />
                  <div className="h-8 bg-cinema-dark rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : movies.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onUpdate={onWatchlistUpdate}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Film className="w-16 h-16 text-cinema-light mx-auto mb-4" />
            <p className="text-cinema-light text-lg">
              {query ? `No movies found for "${query}"` : 'No movies to display'}
            </p>
            <p className="text-muted-foreground text-sm mt-2">
              Try searching for something else or check back later
            </p>
          </div>
        )}
      </div>
    </div>
  );
};