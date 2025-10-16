
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { useTrips } from '@/components/contexts/TripContext';

function Trips() {
  const navigate = useNavigate();
  const { trips } = useTrips();
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">My Trips</h1>
          <Button onClick={() => navigate('/itinerary')} className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Trip
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Saved Trips
            </CardTitle>
          </CardHeader>
          <CardContent>
            {trips.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-300">No trips yet. Create your first itinerary to get started.</p>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {trips.map(trip => (
                  <Card key={trip.id} className="border border-blue-200 dark:border-blue-800">
                    <CardHeader>
                      <CardTitle>{trip.destination}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-gray-700 dark:text-gray-200">
                        <div>Duration: {trip.endDate && trip.startDate ? Math.ceil((new Date(trip.endDate).getTime() - new Date(trip.startDate).getTime()) / (1000 * 60 * 60 * 24)) : '-'} days</div>
                        {trip.budget && <div>Budget: ${trip.budget}</div>}
                        {trip.status && <div>Status: {trip.status}</div>}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


