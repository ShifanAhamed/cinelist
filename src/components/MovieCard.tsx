import { useState } from 'react';
import { Star, Plus, Check, X, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Movie, WatchlistMovie, getImageUrl, formatRating, formatReleaseDate } from '@/lib/tmdb';
import { addToWatchlist, removeFromWatchlist, toggleWatched, isInWatchlist } from '@/lib/watchlist';
import { useToast } from '@/hooks/use-toast';

interface MovieCardProps {
  movie: Movie | WatchlistMovie;
  isInWatchlistView?: boolean;
  onUpdate?: () => void;
}

export const MovieCard = ({ movie, isInWatchlistView = false, onUpdate }: MovieCardProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const inWatchlist = isInWatchlist(movie.id);
  const watchlistMovie = movie as WatchlistMovie;

  const handleAddToWatchlist = async () => {
    setIsLoading(true);
    try {
      addToWatchlist(movie);
      toast({
        title: "Added to watchlist!",
        description: `${movie.title} has been added to your watchlist.`,
      });
      onUpdate?.();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add movie to watchlist.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveFromWatchlist = async () => {
    setIsLoading(true);
    try {
      removeFromWatchlist(movie.id);
      toast({
        title: "Removed from watchlist",
        description: `${movie.title} has been removed from your watchlist.`,
      });
      onUpdate?.();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to remove movie from watchlist.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleWatched = async () => {
    setIsLoading(true);
    try {
      toggleWatched(movie.id);
      toast({
        title: watchlistMovie.watched ? "Marked as unwatched" : "Marked as watched",
        description: `${movie.title} has been ${watchlistMovie.watched ? 'unmarked' : 'marked'} as watched.`,
      });
      onUpdate?.();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update watch status.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="cinema-card group overflow-hidden max-w-sm">
      <div className="relative overflow-hidden">
        <img
          src={getImageUrl(movie.poster_path)}
          alt={movie.title}
          className="w-full h-[300px] object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cinema-darker/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Rating badge */}
        <Badge className="absolute top-2 right-2 bg-cinema-dark/80 text-cinema-gold border-cinema-gold/20">
          <Star className="w-3 h-3 mr-1 fill-current" />
          {formatRating(movie.vote_average)}
        </Badge>

        {/* Watched status for watchlist items */}
        {isInWatchlistView && (
          <Badge 
            className={`absolute top-2 left-2 ${
              watchlistMovie.watched 
                ? 'bg-cinema-gold text-cinema-dark' 
                : 'bg-cinema-dark/80 text-cinema-light border-cinema-light/20'
            }`}
          >
            {watchlistMovie.watched ? <Eye className="w-3 h-3 mr-1" /> : <EyeOff className="w-3 h-3 mr-1" />}
            {watchlistMovie.watched ? 'Watched' : 'To Watch'}
          </Badge>
        )}
      </div>

      <CardContent className="p-4 space-y-3">
        <div className="space-y-2">
          <h3 className="font-display text-lg font-semibold text-foreground line-clamp-1 group-hover:text-cinema-gold transition-colors">
            {movie.title}
          </h3>
          <p className="text-sm text-cinema-light">
            {formatReleaseDate(movie.release_date)}
          </p>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {movie.overview}
          </p>
        </div>

        <div className="flex gap-2 pt-2">
          {!isInWatchlistView ? (
            // Search view - show add/remove button
            !inWatchlist ? (
              <Button
                variant="cinema"
                size="sm"
                onClick={handleAddToWatchlist}
                disabled={isLoading}
                className="flex-1"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add to List
              </Button>
            ) : (
              <Button
                variant="cinemaGhost"
                size="sm"
                disabled={isLoading}
                className="flex-1"
              >
                <Check className="w-4 h-4 mr-1" />
                In Watchlist
              </Button>
            )
          ) : (
            // Watchlist view - show watch/unwatch and remove buttons
            <>
              <Button
                variant={watchlistMovie.watched ? "cinemaGhost" : "cinema"}
                size="sm"
                onClick={handleToggleWatched}
                disabled={isLoading}
                className="flex-1"
              >
                {watchlistMovie.watched ? (
                  <>
                    <EyeOff className="w-4 h-4 mr-1" />
                    Mark Unwatched
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4 mr-1" />
                    Mark Watched
                  </>
                )}
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleRemoveFromWatchlist}
                disabled={isLoading}
                className="px-3"
              >
                <X className="w-4 h-4" />
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
};