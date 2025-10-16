import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MapPin, DollarSign, Clock, Loader2 } from 'lucide-react';
import { useTrips } from '@/components/contexts/TripContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

interface ItineraryItem {
  id: string;
  day: number;
  time: string;
  activity: string;
  location: string;
  cost: number;
}

export default function ItineraryGenerator() {
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [budget, setBudget] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedItinerary, setGeneratedItinerary] = useState<ItineraryItem[]>([]);

  const { generateItinerary, addTrip } = useTrips();
  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!destination || !startDate || !endDate || !budget) {
      toast.error('Please fill in all fields');
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);

    const diffMs = end.getTime() - start.getTime();
    const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    if (days <= 0) {
      toast.error('End date must be after start date');
      return;
    }

    setIsGenerating(true);
    try {
      const itinerary = await generateItinerary(destination, days, parseInt(budget));
      setGeneratedItinerary(itinerary);
      toast.success('Itinerary generated successfully!');
    } catch (error) {
      toast.error('Failed to generate itinerary');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveTrip = () => {
    if (generatedItinerary.length === 0) {
      toast.error('Please generate an itinerary first');
      return;
    }

    addTrip({
      title: `Trip to ${destination}`,
      destination,
      startDate,
      endDate,
      budget: parseInt(budget),
      status: 'planning',
      itinerary: generatedItinerary
    });

    toast.success('Trip saved successfully!');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Itinerary Generator</h1>
          <p className="text-gray-600">Let AI create the perfect travel plan for you</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Trip Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="destination">Destination</Label>
                <Input
                  id="destination"
                  placeholder="e.g., Paris, France"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    min={startDate}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="budget">Budget (USD)</Label>
                <Input
                  id="budget"
                  type="number"
                  placeholder="e.g., 2000"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                />
              </div>

              <Button 
                onClick={handleGenerate} 
                className="w-full" 
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate Itinerary'
                )}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Generated Itinerary
              </CardTitle>
            </CardHeader>
            <CardContent>
              {generatedItinerary.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Your AI-generated itinerary will appear here</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {Array.from(new Set(generatedItinerary.map(item => item.day))).map(day => (
                    <div key={day} className="border-l-4 border-blue-500 pl-4">
                      <h3 className="font-semibold text-lg mb-2">Day {day}</h3>
                      <div className="space-y-2">
                        {generatedItinerary
                          .filter(item => item.day === day)
                          .map(item => (
                            <div key={item.id} className="bg-gray-50 p-3 rounded-lg">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4 text-gray-500" />
                                  <span className="font-medium">{item.time}</span>
                                </div>
                                <div className="flex items-center gap-1 text-green-600">
                                  <DollarSign className="w-4 h-4" />
                                  <span>${item.cost}</span>
                                </div>
                              </div>
                              <p className="font-medium mt-1">{item.activity}</p>
                              <p className="text-sm text-gray-600 flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {item.location}
                              </p>
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
                  
                  <div className="pt-4 border-t">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-semibold">Total Cost:</span>
                      <span className="text-xl font-bold text-green-600">
                        ${generatedItinerary.reduce((sum, item) => sum + item.cost, 0)}
                      </span>
                    </div>
                    <Button onClick={handleSaveTrip} className="w-full">
                      Save Trip
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
