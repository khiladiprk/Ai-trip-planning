import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import RecommendationsModal from '@/components/RecommendationsModal';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  DollarSign, 
  Calendar, 
  BookOpen, 
  Star, 
  Plus,
  TrendingUp,
  Clock,
  Users,
  Settings,
  Plane,
  Camera,
  Coffee,
  Hotel
} from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const [userName] = useState(() => {
    const user = localStorage.getItem('user');
    if (user) {
      const userData = JSON.parse(user);
      return userData.name || 'User';
    }
    return 'Alex';
  });
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [showItineraryModal, setShowItineraryModal] = useState(false);
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [showTripsModal, setShowTripsModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [generatedItinerary, setGeneratedItinerary] = useState<any>(null);
  const [budgetPlan, setBudgetPlan] = useState<any>(null);

  // Quick Currency Converter (embedded)
  const exchangeRates = [
    { currency: 'USD', rate: 1.0, flag: '🇺🇸', name: 'US Dollar' },
    { currency: 'EUR', rate: 0.85, flag: '🇪🇺', name: 'Euro' },
    { currency: 'GBP', rate: 0.73, flag: '🇬🇧', name: 'British Pound' },
    { currency: 'JPY', rate: 110.0, flag: '🇯🇵', name: 'Japanese Yen' },
    { currency: 'INR', rate: 74.5, flag: '🇮🇳', name: 'Indian Rupee' },
  ];
  const [qcAmount, setQcAmount] = useState('100');
  const [qcFrom, setQcFrom] = useState('USD');
  const [qcTo, setQcTo] = useState('EUR');
  const [qcResult, setQcResult] = useState('');
  const convertQuick = () => {
    const amt = parseFloat(qcAmount);
    if (!amt || amt <= 0) return;
    const fromRate = exchangeRates.find(r => r.currency === qcFrom)?.rate || 1;
    const toRate = exchangeRates.find(r => r.currency === qcTo)?.rate || 1;
    const usd = amt / fromRate;
    const out = usd * toRate;
    setQcResult(out.toFixed(2));
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('isAuthenticated');
    navigate('/');
  };

  const handleQuickTrip = () => {
    setShowItineraryModal(true);
  };

  const handleExploreDestinations = () => {
    const destinations = [
      { name: 'Paris, France', flight: '$650', hotel: '$120', attractions: 15, season: 'Spring/Fall' },
      { name: 'Tokyo, Japan', flight: '$890', hotel: '$180', attractions: 20, season: 'Spring/Summer' },
      { name: 'New York, USA', flight: '$320', hotel: '$200', attractions: 25, season: 'Year-round' },
      { name: 'Bali, Indonesia', flight: '$1200', hotel: '$80', attractions: 12, season: 'Dry season' },
      { name: 'Rome, Italy', flight: '$580', hotel: '$140', attractions: 18, season: 'Spring/Fall' }
    ];
    const randomDestination = destinations[Math.floor(Math.random() * destinations.length)];
    
    // Show destination info in a proper format instead of alert
    setDestinationInfo(randomDestination);
  };

  const [destinationInfo, setDestinationInfo] = useState<any>(null);

  const dashboardModules = [
    {
      title: 'Itinerary Generator',
      description: 'Create AI-powered travel itineraries based on your preferences, budget, and time constraints.',
      icon: MapPin,
      buttonText: 'Create Itinerary',
      gradient: 'from-blue-500 to-indigo-600',
      onClick: () => setShowItineraryModal(true)
    },
    {
      title: 'Budget Planner',
      description: 'Estimate trip costs and track expenses for flights, hotels, activities, and more.',
      icon: DollarSign,
      buttonText: 'Plan Budget',
      gradient: 'from-green-500 to-emerald-600',
      onClick: () => setShowBudgetModal(true)
    },
    {
      title: 'Booking Module',
      description: 'Search and book flights, hotels, and activities directly through our integrated platform.',
      icon: Calendar,
      buttonText: 'Start Booking',
      gradient: 'from-purple-500 to-violet-600',
      onClick: () => navigate('/book')
    },
    // Removed 'Saved Trips' card from dashboardModules
    {
      title: 'AI Recommendations',
      description: 'Get personalized suggestions for attractions, restaurants, and hidden gems.',
      icon: Star,
      buttonText: 'Get Recommendations',
      gradient: 'from-pink-500 to-rose-600',
      onClick: () => setShowRecommendations(true)
    }
  ];

  const quickStats = [
  { label: 'Trips Planned', value: '3', icon: MapPin, color: 'text-blue-600' },
  { label: 'Money Saved', value: '$1,240', icon: DollarSign, color: 'text-green-600' },
  { label: 'Hours Saved', value: '24', icon: Clock, color: 'text-purple-600' }
  ];

  const recentActivity = [
  { action: 'Created itinerary for Tokyo, Japan', time: '2 hours ago', icon: MapPin, details: 'Generated 7-day itinerary with 15 attractions and restaurant recommendations.' },
  { action: 'Saved $200 on flight booking', time: '1 day ago', icon: DollarSign, details: 'Found better deal on Air France flight to Paris through price comparison.' },
  { action: 'Added 5 restaurants to wishlist', time: '2 days ago', icon: Star, details: 'Saved highly-rated local restaurants in Barcelona for upcoming trip.' },
  { action: 'Completed trip to Barcelona', time: '1 week ago', icon: Calendar, details: 'Trip completed successfully. Total spent: $1,850. Rating: 5/5 stars.' }
  ];

  const generateItinerary = (formData: any) => {
    const itinerary = {
      destination: formData.destination,
      duration: formData.duration,
      budget: formData.budget,
      interests: formData.interests,
      days: Array.from({ length: parseInt(formData.duration) }, (_, i) => ({
        day: i + 1,
        title: `Day ${i + 1}`,
        activities: [
          { time: '09:00', activity: 'Morning exploration', location: 'City center' },
          { time: '12:00', activity: 'Lunch at local restaurant', location: 'Historic district' },
          { time: '14:00', activity: 'Afternoon sightseeing', location: 'Main attractions' },
          { time: '18:00', activity: 'Evening leisure', location: 'Entertainment area' }
        ]
      }))
    };
    setGeneratedItinerary(itinerary);
  };

  const saveGeneratedItinerary = async () => {
    try {
      const rawUser = localStorage.getItem('user');
      if (!rawUser) {
        alert('Please sign in to save itineraries');
        navigate('/auth');
        return;
      }
      const user = JSON.parse(rawUser);
      const payload = {
        userId: user.id,
        destination: generatedItinerary.destination,
        duration: Number(generatedItinerary.duration),
        budget: generatedItinerary.budget,
        interests: generatedItinerary.interests,
        itinerary: generatedItinerary,
      };
      const res = await fetch('/api/trips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Failed to save');
      }
      alert('Itinerary saved');
      setGeneratedItinerary(null);
      setShowItineraryModal(false);
    } catch (e: any) {
      alert(e.message || 'Failed to save itinerary');
    }
  };

  const createBudgetPlan = (formData: any) => {
    const plan = {
      totalBudget: formData.totalBudget,
      currency: formData.currency,
      breakdown: {
        flights: formData.flights,
        hotels: formData.hotels,
        food: formData.food,
        activities: formData.activities
      },
      recommendations: [
        'Your budget distribution looks good!',
        'Consider booking flights 2-3 months in advance for better deals',
        'Look for hotels with breakfast included to save on food costs'
      ]
    };
    setBudgetPlan(plan);
  };

  const DashboardCard = ({ title, description, icon: Icon, buttonText, onClick, gradient }: any) => (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md">
      <CardHeader className="pb-4">
        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <CardTitle className="text-xl font-semibold text-gray-900 dark:text-gray-100">{title}</CardTitle>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          {description}
        </p>
      </CardHeader>
      <CardContent className="pt-0">
        <Button 
          onClick={onClick}
          className={`w-full bg-gradient-to-r ${gradient} hover:opacity-90 transition-opacity duration-200`}
        >
          {buttonText}
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      <Navbar isAuthenticated={true} onLogout={handleLogout} />
      
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Welcome back, {userName}! ✈️
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Ready to plan your next adventure? Let's make it unforgettable.
          </p>
        </div>

        {/* Destination Info Card */}
        {destinationInfo && (
          <Card className="mb-8 border-l-4 border-l-blue-500">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    🌍 Exploring {destinationInfo.name}
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Average Flight:</span>
                      <p className="font-semibold text-green-600">{destinationInfo.flight}</p>
                    </div>
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Hotels from:</span>
                      <p className="font-semibold text-blue-600">{destinationInfo.hotel}/night</p>
                    </div>
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Top attractions:</span>
                      <p className="font-semibold text-purple-600">{destinationInfo.attractions}+</p>
                    </div>
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Best time:</span>
                      <p className="font-semibold text-orange-600">{destinationInfo.season}</p>
                    </div>
                  </div>
                </div>
                <Button onClick={() => setDestinationInfo(null)} variant="ghost" size="sm">
                  ✕
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {quickStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="border-0 shadow-md cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-300">{stat.label}</p>
                      <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                    </div>
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Dashboard Modules */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Travel Tools</h2>
              <Button variant="outline" size="sm" className="flex items-center space-x-2" onClick={handleQuickTrip}>
                <Plus className="w-4 h-4" />
                <span>Quick Trip</span>
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {dashboardModules.map((module, index) => (
                <DashboardCard
                  key={index}
                  title={module.title}
                  description={module.description}
                  icon={module.icon}
                  buttonText={module.buttonText}
                  onClick={module.onClick}
                  gradient={module.gradient}
                />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Currency Converter */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <DollarSign className="w-5 h-5 text-emerald-600" />
                  <span>Quick Currency Converter</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="qc-amount">Amount</Label>
                    <Input id="qc-amount" type="number" value={qcAmount} onChange={(e) => setQcAmount(e.target.value)} />
                  </div>
                  <div className="flex items-end">
                    <Button className="w-full" onClick={convertQuick}>Convert</Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="qc-from">From</Label>
                    <select id="qc-from" className="w-full p-2 border rounded-md" value={qcFrom} onChange={(e) => setQcFrom(e.target.value)}>
                      {exchangeRates.map(r => (
                        <option key={r.currency} value={r.currency}>{r.flag} {r.currency}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="qc-to">To</Label>
                    <select id="qc-to" className="w-full p-2 border rounded-md" value={qcTo} onChange={(e) => setQcTo(e.target.value)}>
                      {exchangeRates.map(r => (
                        <option key={r.currency} value={r.currency}>{r.flag} {r.currency}</option>
                      ))}
                    </select>
                  </div>
                </div>
                {qcResult && (
                  <div className="text-sm text-gray-700 dark:text-gray-300">
                    Result: <span className="font-semibold">{qcResult} {qcTo}</span>
                  </div>
                )}
                <Button variant="outline" className="w-full" onClick={() => navigate('/currency')}>Open Full Converter</Button>
              </CardContent>
            </Card>
            {/* Recent Activity */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <span>Recent Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity, index) => {
                  const Icon = activity.icon;
                  return (
                    <div key={index} className="flex items-start space-x-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 p-2 rounded-lg transition-colors">
                      <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{activity.action}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{activity.details}</p>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-green-600" />
                  <span>Quick Actions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={handleQuickTrip}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  New Trip
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={handleExploreDestinations}
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  Explore Destinations
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => setShowRecommendations(true)}
                >
                  <Star className="w-4 h-4 mr-2" />
                  View Recommendations
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
              onClick={() => navigate('/book')}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Book Travel
                </Button>
              </CardContent>
            </Card>

            {/* Travel Tip */}
            <Card className="border-0 shadow-md bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
                    <Star className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Travel Tip</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      Book flights on Tuesday afternoons for the best deals. Airlines often release discounts on Monday evenings!
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Modals */}
      <RecommendationsModal 
        isOpen={showRecommendations} 
        onClose={() => setShowRecommendations(false)} 
      />

      {/* Itinerary Modal */}
      <Dialog open={showItineraryModal} onOpenChange={setShowItineraryModal}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              <span>AI Itinerary Generator</span>
            </DialogTitle>
            <DialogDescription>
              Create a personalized travel itinerary powered by AI
            </DialogDescription>
          </DialogHeader>
          
          {!generatedItinerary ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="destination">Destination</Label>
                  <Input id="destination" placeholder="e.g., Paris, France" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (days)</Label>
                  <Input id="duration" type="number" placeholder="7" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="interests">Interests</Label>
                <Input id="interests" placeholder="e.g., culture, food, adventure, history" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="budget">Budget Range</Label>
                <Input id="budget" placeholder="e.g., $1000-2000" />
              </div>
              <Button 
                className="w-full bg-gradient-to-r from-blue-500 to-indigo-600" 
                onClick={() => {
                  const formData = {
                    destination: (document.getElementById('destination') as HTMLInputElement)?.value || 'Paris, France',
                    duration: (document.getElementById('duration') as HTMLInputElement)?.value || '7',
                    interests: (document.getElementById('interests') as HTMLInputElement)?.value || 'culture, food',
                    budget: (document.getElementById('budget') as HTMLInputElement)?.value || '$1500'
                  };
                  generateItinerary(formData);
                }}
              >
                Generate Itinerary
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  🗺️ {generatedItinerary.destination} - {generatedItinerary.duration} Days
                </h3>
                <p className="text-gray-600 dark:text-gray-300">Budget: {generatedItinerary.budget}</p>
              </div>
              
              <div className="space-y-4">
                {generatedItinerary.days.map((day: any) => (
                  <Card key={day.day}>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">{day.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {day.activities.map((activity: any, index: number) => (
                        <div key={index} className="flex items-center space-x-3 p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <Badge variant="outline">{activity.time}</Badge>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900 dark:text-gray-100">{activity.activity}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{activity.location}</p>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div className="flex space-x-4">
                <Button 
                  className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600"
                  onClick={saveGeneratedItinerary}
                >
                  Save Itinerary
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setGeneratedItinerary(null)}
                >
                  Generate New
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Budget Modal */}
      <Dialog open={showBudgetModal} onOpenChange={setShowBudgetModal}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5 text-green-600" />
              <span>Smart Budget Planner</span>
            </DialogTitle>
            <DialogDescription>
              Plan and track your travel expenses with AI insights
            </DialogDescription>
          </DialogHeader>
          
          {!budgetPlan ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="total-budget">Total Budget</Label>
                  <Input id="total-budget" type="number" placeholder="2000" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Input id="currency" placeholder="USD" />
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold">Budget Breakdown</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Flights ($)</Label>
                    <Input id="flights" type="number" placeholder="800" />
                  </div>
                  <div className="space-y-2">
                    <Label>Hotels ($)</Label>
                    <Input id="hotels" type="number" placeholder="600" />
                  </div>
                  <div className="space-y-2">
                    <Label>Food ($)</Label>
                    <Input id="food" type="number" placeholder="400" />
                  </div>
                  <div className="space-y-2">
                    <Label>Activities ($)</Label>
                    <Input id="activities" type="number" placeholder="200" />
                  </div>
                </div>
              </div>
              <Button 
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600" 
                onClick={() => {
                  const formData = {
                    totalBudget: (document.getElementById('total-budget') as HTMLInputElement)?.value || '2000',
                    currency: (document.getElementById('currency') as HTMLInputElement)?.value || 'USD',
                    flights: (document.getElementById('flights') as HTMLInputElement)?.value || '800',
                    hotels: (document.getElementById('hotels') as HTMLInputElement)?.value || '600',
                    food: (document.getElementById('food') as HTMLInputElement)?.value || '400',
                    activities: (document.getElementById('activities') as HTMLInputElement)?.value || '200'
                  };
                  createBudgetPlan(formData);
                }}
              >
                Create Budget Plan
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  💰 Budget Analysis Complete
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Total Budget: {budgetPlan.totalBudget} {budgetPlan.currency}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(budgetPlan.breakdown).map(([category, amount]) => {
                  const percentage = Math.round((Number(amount) / Number(budgetPlan.totalBudget)) * 100);
                  return (
                    <Card key={category}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="capitalize font-medium">{category}</span>
                          <span className="font-bold">${String(amount)}</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-green-500 to-emerald-600 h-2 rounded-full"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{percentage}%</span>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
              
              <Card className="bg-blue-50 dark:bg-blue-950">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2">💡 AI Recommendations</h4>
                  <ul className="space-y-1 text-sm">
                    {budgetPlan.recommendations.map((rec: string, index: number) => (
                      <li key={index} className="flex items-start space-x-2">
                        <span>•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              
              <div className="flex space-x-4">
                <Button 
                  className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600"
                  onClick={() => {
                    setBudgetPlan(null);
                    setShowBudgetModal(false);
                  }}
                >
                  Save Budget Plan
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setBudgetPlan(null)}
                >
                  Create New
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Other modals remain the same... */}
    </div>
  );
}