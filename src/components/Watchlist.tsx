import { useState, useEffect } from 'react';
import { Eye, EyeOff, Film, Calendar, Star } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { MovieCard } from './MovieCard';
import { WatchlistMovie, getWatchlist } from '@/lib/watchlist';

interface WatchlistProps {
  onUpdate?: () => void;
}

export const Watchlist = ({ onUpdate }: WatchlistProps) => {
  const [watchlist, setWatchlist] = useState<WatchlistMovie[]>([]);
  const [activeTab, setActiveTab] = useState('all');

  const loadWatchlist = () => {
    const movies = getWatchlist();
    setWatchlist(movies);
  };

  useEffect(() => {
    loadWatchlist();
  }, []);

  const handleUpdate = () => {
    loadWatchlist();
    onUpdate?.();
  };

  const toWatchMovies = watchlist.filter(movie => !movie.watched);
  const watchedMovies = watchlist.filter(movie => movie.watched);

  const renderMovieGrid = (movies: WatchlistMovie[]) => {
    if (movies.length === 0) {
      return (
        <div className="text-center py-12">
          <Film className="w-16 h-16 text-cinema-light mx-auto mb-4" />
          <p className="text-cinema-light text-lg mb-2">No movies here yet</p>
          <p className="text-muted-foreground text-sm">
            Start adding movies to your watchlist to see them here
          </p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            isInWatchlistView={true}
            onUpdate={handleUpdate}
          />
        ))}
      </div>
    );
  };

  const getStats = () => {
    const totalMovies = watchlist.length;
    const watchedCount = watchedMovies.length;
    const toWatchCount = toWatchMovies.length;
    const averageRating = watchlist.length > 0 
      ? (watchlist.reduce((sum, movie) => sum + movie.vote_average, 0) / watchlist.length).toFixed(1)
      : '0.0';

    return { totalMovies, watchedCount, toWatchCount, averageRating };
  };

  const stats = getStats();

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="cinema-card">
          <CardContent className="p-4 text-center">
            <Film className="w-8 h-8 text-cinema-gold mx-auto mb-2" />
            <div className="font-display text-2xl text-foreground">{stats.totalMovies}</div>
            <div className="text-sm text-cinema-light">Total Movies</div>
          </CardContent>
        </Card>
        
        <Card className="cinema-card">
          <CardContent className="p-4 text-center">
            <EyeOff className="w-8 h-8 text-cinema-red mx-auto mb-2" />
            <div className="font-display text-2xl text-foreground">{stats.toWatchCount}</div>
            <div className="text-sm text-cinema-light">To Watch</div>
          </CardContent>
        </Card>
        
        <Card className="cinema-card">
          <CardContent className="p-4 text-center">
            <Eye className="w-8 h-8 text-cinema-gold mx-auto mb-2" />
            <div className="font-display text-2xl text-foreground">{stats.watchedCount}</div>
            <div className="text-sm text-cinema-light">Watched</div>
          </CardContent>
        </Card>
        
        <Card className="cinema-card">
          <CardContent className="p-4 text-center">
            <Star className="w-8 h-8 text-cinema-gold mx-auto mb-2 fill-current" />
            <div className="font-display text-2xl text-foreground">{stats.averageRating}</div>
            <div className="text-sm text-cinema-light">Avg Rating</div>
          </CardContent>
        </Card>
      </div>

      {/* Watchlist Tabs */}
      <Card className="cinema-card">
        <CardHeader>
          <CardTitle className="font-display text-2xl text-cinema-gold flex items-center gap-2">
            <Film className="w-6 h-6" />
            My Watchlist
          </CardTitle>
          <CardDescription className="text-cinema-light">
            Manage your movie collection
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-cinema-dark border border-border">
              <TabsTrigger 
                value="all" 
                className="data-[state=active]:bg-cinema-gold data-[state=active]:text-cinema-dark"
              >
                All ({stats.totalMovies})
              </TabsTrigger>
              <TabsTrigger 
                value="towatch"
                className="data-[state=active]:bg-cinema-gold data-[state=active]:text-cinema-dark"
              >
                To Watch ({stats.toWatchCount})
              </TabsTrigger>
              <TabsTrigger 
                value="watched"
                className="data-[state=active]:bg-cinema-gold data-[state=active]:text-cinema-dark"
              >
                Watched ({stats.watchedCount})
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="mt-6">
              {renderMovieGrid(watchlist)}
            </TabsContent>
            
            <TabsContent value="towatch" className="mt-6">
              {renderMovieGrid(toWatchMovies)}
            </TabsContent>
            
            <TabsContent value="watched" className="mt-6">
              {renderMovieGrid(watchedMovies)}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};