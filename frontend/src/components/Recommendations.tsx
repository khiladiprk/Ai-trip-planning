import { useState, useEffect } from 'react';
import { getRecommendations as getGeminiRecommendations } from '@/lib/gemini';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { MapPin, Star, Clock, DollarSign, Search, Loader2, Heart, Share2, Calendar } from 'lucide-react';

interface Recommendation {
  id: string;
  name: string;
  type: 'restaurant' | 'attraction' | 'hotel' | 'activity';
  rating: number;
  price: string;
  description: string;
  location: string;
  duration?: string;
  image: string;
}

export default function Recommendations() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [destination, setDestination] = useState('');
  const [selectedRec, setSelectedRec] = useState<Recommendation | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  const mockRecommendations: Recommendation[] = [
    {
      id: '1',
      name: 'Eiffel Tower',
      type: 'attraction',
      rating: 4.8,
      price: '€25',
      description: 'Iconic iron lattice tower and symbol of Paris. Visit during sunset for breathtaking views of the city.',
      location: 'Paris, France',
      duration: '2-3 hours',
      image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=300'
    },
    {
      id: '2',
      name: 'Le Comptoir du Relais',
      type: 'restaurant',
      rating: 4.6,
      price: '€€€',
      description: 'Traditional French bistro with authentic cuisine and cozy atmosphere. Famous for their duck confit.',
      location: 'Saint-Germain, Paris',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300'
    },
    {
      id: '3',
      name: 'Seine River Cruise',
      type: 'activity',
      rating: 4.7,
      price: '€15',
      description: 'Scenic boat tour along the Seine River with commentary about Paris landmarks.',
      location: 'Paris, France',
      duration: '1 hour',
      image: 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=300'
    },
    {
      id: '4',
      name: 'Hotel des Grands Boulevards',
      type: 'hotel',
      rating: 4.5,
      price: '€€€€',
      description: 'Boutique hotel in the heart of Paris with elegant rooms and excellent service.',
      location: '2nd Arrondissement, Paris',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300'
    },
    {
      id: '5',
      name: 'Louvre Museum',
      type: 'attraction',
      rating: 4.9,
      price: '€17',
      description: 'World\'s largest art museum housing the Mona Lisa and thousands of other masterpieces.',
      location: 'Paris, France',
      duration: '3-4 hours',
      image: 'https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=300'
    },
    {
      id: '6',
      name: 'L\'As du Fallafel',
      type: 'restaurant',
      rating: 4.4,
      price: '€',
      description: 'Famous falafel spot in the Marais district, perfect for a quick and delicious meal.',
      location: 'Marais, Paris',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300'
    }
  ];

  const getRecommendations = async () => {
    if (!destination.trim()) return;
    setLoading(true);
    try {
      const prompt = `Suggest 5 travel recommendations for ${destination} for 5 days. Return each as a short bullet point.`;
      const aiResponse = await getGeminiRecommendations(prompt);
      // Try to split the response into lines or bullets
      let items = aiResponse
        .split(/\n|\r|\u2022|\-/)
        .map(s => s.trim())
        .filter(Boolean);
      if (items.length === 0) items = [aiResponse];
      setRecommendations(
        items.map((desc, idx) => ({
          id: `ai-${idx+1}`,
          name: `AI Recommendation ${idx+1}`,
          type: 'activity',
          rating: 5,
          price: '',
          description: desc,
          location: destination,
          image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300'
        }))
      );
    } catch (e) {
        setRecommendations([]);
    }
    setLoading(false);
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  const addToTrip = (rec: Recommendation) => {
    alert(`✅ Added to Trip!\n\n"${rec.name}" has been added to your current trip itinerary.\n\nYou can view and manage it in your dashboard.`);
  };

  const shareRecommendation = (rec: Recommendation) => {
    alert(`📤 Share "${rec.name}"\n\nLink copied to clipboard!\n\nShare this amazing ${rec.type} with your travel companions.`);
  };

  const bookNow = (rec: Recommendation) => {
    if (rec.type === 'hotel') {
      alert(`🏨 Hotel Booking\n\nRedirecting to booking page for "${rec.name}"...\n\nAvailable dates and rates loading...`);
    } else if (rec.type === 'restaurant') {
      alert(`🍽️ Restaurant Reservation\n\nOpening reservation system for "${rec.name}"...\n\nSelect your preferred time and party size.`);
    } else if (rec.type === 'activity' || rec.type === 'attraction') {
      alert(`🎫 Ticket Booking\n\nBooking tickets for "${rec.name}"...\n\nChoose your visit date and time slot.`);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'restaurant': return '🍽️';
      case 'attraction': return '🏛️';
      case 'hotel': return '🏨';
      case 'activity': return '🎯';
      default: return '📍';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'restaurant': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'attraction': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'hotel': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'activity': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          AI Travel Recommendations
        </h1>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Discover amazing places, restaurants, and activities tailored to your preferences
        </p>
      </div>

      {/* Search Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="w-5 h-5" />
            Get Personalized Recommendations
          </CardTitle>
          <CardDescription>
            Enter your destination to get AI-powered travel suggestions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Input
              placeholder="Enter destination (e.g., Paris, Tokyo, New York)"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && getRecommendations()}
              className="flex-1"
            />
            <Button 
              onClick={getRecommendations}
              disabled={loading || !destination.trim()}
              className="min-w-[120px]"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" />
                  Get Recommendations
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Filter Buttons */}
      {recommendations.length > 0 && (
        <div className="flex flex-wrap gap-2 justify-center">
        </div>
      )}

      {/* Recommendations Grid */}
      {recommendations.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
            Recommended for {destination || 'Paris'}
          </h2>
          {/* If AI recommendations, show a badge */}
          {recommendations[0]?.id.startsWith('ai-') && (
            <div className="flex justify-center mb-2">
              <Badge className="bg-gradient-to-r from-blue-500 to-green-500 text-white">AI Powered</Badge>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.map((rec) => (
              <Card key={rec.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="relative">
                  <img
                    src={rec.image}
                    alt={rec.name}
                    className="w-full h-48 object-cover rounded-t-lg cursor-pointer"
                    onClick={() => setSelectedRec(rec)}
                  />
                  <Badge className={`absolute top-2 left-2 ${getTypeColor(rec.type)}`}>
                    {getTypeIcon(rec.type)} {rec.type}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                    onClick={() => toggleFavorite(rec.id)}
                  >
                    <Heart 
                      className={`w-4 h-4 ${
                        favorites.includes(rec.id) 
                          ? 'fill-red-500 text-red-500' 
                          : 'text-gray-600'
                      }`} 
                    />
                  </Button>
                </div>
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <CardTitle 
                      className="text-lg group-hover:text-blue-600 transition-colors cursor-pointer"
                      onClick={() => setSelectedRec(rec)}
                    >
                      {rec.name}
                    </CardTitle>
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {rec.rating}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {rec.location}
                    </div>
                    {rec.duration && (
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {rec.duration}
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
                    {rec.description}
                  </p>
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-1 text-green-600 dark:text-green-400 font-semibold">
                      <DollarSign className="w-4 h-4" />
                      {rec.price}
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => shareRecommendation(rec)}
                      >
                        <Share2 className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => addToTrip(rec)}
                      >
                        <Calendar className="w-4 h-4 mr-1" />
                        Add to Trip
                      </Button>
                    </div>
                  </div>
                  <Button 
                    className="w-full" 
                    size="sm"
                    onClick={() => bookNow(rec)}
                  >
                    {rec.type === 'hotel' ? 'Book Room' :
                     rec.type === 'restaurant' ? 'Make Reservation' :
                     'Book Tickets'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && recommendations.length === 0 && destination && (
        <Card className="text-center py-12">
          <CardContent>
            <div className="space-y-4">
              <div className="text-6xl">🗺️</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                No recommendations found
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Try searching for a different destination or check your spelling
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Detailed View Modal */}
      <Dialog open={!!selectedRec} onOpenChange={() => setSelectedRec(null)}>
        <DialogContent className="max-w-2xl">
          {selectedRec && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center space-x-2">
                  <span className="text-2xl">{getTypeIcon(selectedRec.type)}</span>
                  <span>{selectedRec.name}</span>
                </DialogTitle>
                <DialogDescription>
                  {selectedRec.location} • {selectedRec.rating} ⭐ • {selectedRec.price}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <img
                  src={selectedRec.image}
                  alt={selectedRec.name}
                  className="w-full h-64 object-cover rounded-lg"
                />
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {selectedRec.description}
                </p>
                {selectedRec.duration && (
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>Duration: {selectedRec.duration}</span>
                  </div>
                )}
                <div className="flex gap-2 pt-4">
                  <Button 
                    className="flex-1"
                    onClick={() => {
                      bookNow(selectedRec);
                      setSelectedRec(null);
                    }}
                  >
                    {selectedRec.type === 'hotel' ? 'Book Room' :
                     selectedRec.type === 'restaurant' ? 'Make Reservation' :
                     'Book Tickets'}
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => {
                      addToTrip(selectedRec);
                      setSelectedRec(null);
                    }}
                  >
                    Add to Trip
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => shareRecommendation(selectedRec)}
                  >
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
