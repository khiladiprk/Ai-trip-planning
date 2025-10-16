import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star, Clock, DollarSign, Utensils, Camera, Mountain } from 'lucide-react';

interface Recommendation {
  id: string;
  name: string;
  type: 'restaurant' | 'attraction' | 'activity' | 'hotel';
  rating: number;
  price: string;
  description: string;
  location: string;
  duration?: string;
  image: string;
}

interface RecommendationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RecommendationsModal({ isOpen, onClose }: RecommendationsModalProps) {
  const [destination, setDestination] = useState('');
  const [interests, setInterests] = useState('');
  const [budget, setBudget] = useState('');
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const mockRecommendations: Recommendation[] = [
    {
      id: '1',
      name: 'Eiffel Tower',
      type: 'attraction',
      rating: 4.8,
      price: '€25',
      description: 'Iconic iron lattice tower and symbol of Paris',
      location: 'Champ de Mars, Paris',
      duration: '2-3 hours',
      image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=300&h=200&fit=crop'
    },
    {
      id: '2',
      name: 'Le Comptoir du Relais',
      type: 'restaurant',
      rating: 4.6,
      price: '€€€',
      description: 'Traditional French bistro with authentic cuisine',
      location: '9 Carrefour de l\'Odéon, Paris',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&h=200&fit=crop'
    },
    {
      id: '3',
      name: 'Seine River Cruise',
      type: 'activity',
      rating: 4.5,
      price: '€15',
      description: 'Scenic boat tour along the Seine River',
      location: 'Port de la Bourdonnais, Paris',
      duration: '1 hour',
      image: 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=300&h=200&fit=crop'
    },
    {
      id: '4',
      name: 'Hotel des Grands Boulevards',
      type: 'hotel',
      rating: 4.7,
      price: '€€€€',
      description: 'Boutique hotel in the heart of Paris',
      location: '17 Boulevard Poissonnière, Paris',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&h=200&fit=crop'
    }
  ];

  const getRecommendations = async () => {
    if (!destination.trim()) {
      alert('Please enter a destination');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Filter and customize recommendations based on input
    const filteredRecommendations = mockRecommendations.map(rec => ({
      ...rec,
      location: rec.location.replace('Paris', destination)
    }));
    
    setRecommendations(filteredRecommendations);
    setIsLoading(false);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'restaurant': return <Utensils className="w-4 h-4" />;
      case 'attraction': return <Camera className="w-4 h-4" />;
      case 'activity': return <Mountain className="w-4 h-4" />;
      case 'hotel': return <MapPin className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'restaurant': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'attraction': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'activity': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'hotel': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Star className="w-5 h-5 text-yellow-500" />
            <span>AI Travel Recommendations</span>
          </DialogTitle>
          <DialogDescription>
            Get personalized recommendations for your destination based on your preferences.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Input Form */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="destination">Destination</Label>
              <Input
                id="destination"
                placeholder="e.g., Paris, Tokyo, New York"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="interests">Interests</Label>
              <Input
                id="interests"
                placeholder="e.g., food, culture, adventure"
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="budget">Budget Range</Label>
              <Input
                id="budget"
                placeholder="e.g., $50-100/day"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              />
            </div>
          </div>

          <Button 
            onClick={getRecommendations} 
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
          >
            {isLoading ? 'Getting Recommendations...' : 'Get AI Recommendations'}
          </Button>

          {/* Recommendations Results */}
          {recommendations.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Recommended for {destination}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recommendations.map((rec) => (
                  <Card key={rec.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-video relative">
                      <img 
                        src={rec.image} 
                        alt={rec.name}
                        className="w-full h-full object-cover"
                      />
                      <Badge className={`absolute top-2 left-2 ${getTypeColor(rec.type)}`}>
                        {getTypeIcon(rec.type)}
                        <span className="ml-1 capitalize">{rec.type}</span>
                      </Badge>
                    </div>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">{rec.name}</CardTitle>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{rec.rating}</span>
                        </div>
                      </div>
                      <CardDescription className="flex items-center space-x-2 text-sm">
                        <MapPin className="w-3 h-3" />
                        <span>{rec.location}</span>
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{rec.description}</p>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-4 text-sm">
                          <div className="flex items-center space-x-1">
                            <DollarSign className="w-3 h-3" />
                            <span>{rec.price}</span>
                          </div>
                          {rec.duration && (
                            <div className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{rec.duration}</span>
                            </div>
                          )}
                        </div>
                        <Button size="sm" variant="outline">
                          Add to Trip
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}