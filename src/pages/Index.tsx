import { useState } from 'react';
import { Film, Search, List, Popcorn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MovieSearch } from '@/components/MovieSearch';
import { Watchlist } from '@/components/Watchlist';

const Index = () => {
  const [activeTab, setActiveTab] = useState('search');
  const [watchlistKey, setWatchlistKey] = useState(0);

  const handleWatchlistUpdate = () => {
    // Force re-render of watchlist component
    setWatchlistKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen gradient-hero">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 gradient-gold rounded-lg flex items-center justify-center">
                <Film className="w-6 h-6 text-cinema-dark" />
              </div>
              <div>
                <h1 className="font-display text-2xl text-cinema-gold">CineList</h1>
                <p className="text-sm text-cinema-light">Your personal movie companion</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant={activeTab === 'search' ? 'cinema' : 'cinemaGhost'}
                onClick={() => setActiveTab('search')}
                size="sm"
              >
                <Search className="w-4 h-4 mr-2" />
                Discover
              </Button>
              <Button
                variant={activeTab === 'watchlist' ? 'cinema' : 'cinemaGhost'}
                onClick={() => setActiveTab('watchlist')}
                size="sm"
              >
                <List className="w-4 h-4 mr-2" />
                My List
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      {activeTab === 'search' && (
        <section className="py-12 bg-gradient-to-b from-cinema-darker/20 to-transparent">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 gradient-gold rounded-full flex items-center justify-center shadow-[var(--shadow-glow)]">
                  <Popcorn className="w-10 h-10 text-cinema-dark" />
                </div>
              </div>
              <h2 className="font-display text-4xl md:text-6xl text-foreground leading-tight">
                Never Forget a 
                <span className="text-cinema-gold"> Great Movie</span>
              </h2>
              <p className="text-lg text-cinema-light max-w-2xl mx-auto">
                Discover amazing films, build your personal watchlist, and never miss out on the movies everyone's talking about.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsContent value="search" className="mt-0">
            <MovieSearch onWatchlistUpdate={handleWatchlistUpdate} />
          </TabsContent>
          
          <TabsContent value="watchlist" className="mt-0">
            <Watchlist key={watchlistKey} onUpdate={handleWatchlistUpdate} />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2">
              <Film className="w-5 h-5 text-cinema-gold" />
              <span className="font-display text-cinema-gold">CineList</span>
            </div>
            <p className="text-sm text-cinema-light">
              Powered by TMDB API • Built with React & TailwindCSS
            </p>
            <div className="flex justify-center gap-4 text-xs text-muted-foreground">
              <span>© 2024 CineList</span>
              <span>•</span>
              <span>For demo purposes only</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;