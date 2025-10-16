import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plane, Clock, Users } from 'lucide-react';
import { FlightData } from '../lib/api';

interface FlightResultsProps {
  flights: FlightData[];
  loading: boolean;
  onBook: (flight: FlightData) => void;
}

export default function FlightResults({ flights = [], loading, onBook }: FlightResultsProps) {
  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Plane className="w-5 h-5 text-blue-600" />
            <span>Searching Flights...</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!flights || flights.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Plane className="w-5 h-5 text-blue-600" />
            <span>Flight Results</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Plane className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400">
              No flights found. Try searching with different criteria.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Plane className="w-5 h-5 text-blue-600" />
          <span>Flight Results ({flights.length} found)</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {flights.map((flight) => (
            <div
              key={flight.id}
              className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-white dark:bg-gray-800"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <div className="text-2xl">{flight.logo}</div>
                    <div>
                      <h3 className="font-semibold text-lg">{flight.airline}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {flight.departure} → {flight.arrival}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{flight.departureTime} - {flight.arrivalTime}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Plane className="w-4 h-4" />
                      <span>{flight.duration}</span>
                    </div>
                    <div>
                      {flight.stops === 0 ? (
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          Direct
                        </Badge>
                      ) : (
                        <Badge variant="outline">
                          {flight.stops} stop{flight.stops > 1 ? 's' : ''}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600 mb-2">
                    ${flight.price}
                  </div>
                  <Button 
                    onClick={() => onBook(flight)}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Select Flight
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}