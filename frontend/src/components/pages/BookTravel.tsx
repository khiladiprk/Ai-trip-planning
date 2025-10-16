import React, { useState } from 'react';
import CurrencyConverter from '@/components/pages/CurrencyConverter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Plane, 
  Hotel, 
  MapPin, 
  Calendar, 
  Users, 
  Clock,
  Star,
  Wifi,
  Car,
  Coffee,
  Search,
  Loader2,
  DollarSign,
  Save
} from 'lucide-react';
import { toast } from 'sonner';
import { useTrips } from '@/components/contexts/TripContext';

interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  departure: {
    airport: string;
    time: string;
    city: string;
  };
  arrival: {
    airport: string;
    time: string;
    city: string;
  };
  duration: string;
  price: number;
  stops: number;
  class: string;
}

interface HotelResult {
  id: string;
  name: string;
  rating: number;
  location: string;
  price: number;
  amenities: string[];
  image: string;
  description: string;
}

export default function BookTravel() {
  const [activeTab, setActiveTab] = useState('flights');
  const { addTrip } = useTrips();
  
  // Flight search state
  const [flightSearch, setFlightSearch] = useState({
    from: '',
    to: '',
    departure: '',
    return: '',
    passengers: '1',
    class: 'economy'
  });
  const [flights, setFlights] = useState<Flight[]>([]);
  const [isSearchingFlights, setIsSearchingFlights] = useState(false);

  // Hotel search state
  const [hotelSearch, setHotelSearch] = useState({
    destination: '',
    checkin: '',
    checkout: '',
    guests: '1',
    rooms: '1'
  });
  const [hotels, setHotels] = useState<HotelResult[]>([]);
  const [isSearchingHotels, setIsSearchingHotels] = useState(false);

  // Car rental search state
  const [carSearch, setCarSearch] = useState({
    location: '',
    pickup: '',
    dropoff: ''
  });
  const [cars, setCars] = useState<Array<{ id: string; model: string; company: string; price: number; type: string }>>([]);
  const [isSearchingCars, setIsSearchingCars] = useState(false);

  // Selected bookings state
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  const [selectedHotel, setSelectedHotel] = useState<HotelResult | null>(null);
  const [selectedCar, setSelectedCar] = useState<{ id: string; model: string; company: string; price: number; type: string } | null>(null);

  const searchFlights = async () => {
    if (!flightSearch.from || !flightSearch.to || !flightSearch.departure) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSearchingFlights(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockFlights: Flight[] = [
        {
          id: '1',
          airline: 'Delta Airlines',
          flightNumber: 'DL 1234',
          departure: { airport: 'JFK', time: '08:30', city: flightSearch.from },
          arrival: { airport: 'LAX', time: '11:45', city: flightSearch.to },
          duration: '6h 15m',
          price: 299,
          stops: 0,
          class: 'Economy'
        },
        {
          id: '2',
          airline: 'American Airlines',
          flightNumber: 'AA 5678',
          departure: { airport: 'JFK', time: '14:20', city: flightSearch.from },
          arrival: { airport: 'LAX', time: '17:55', city: flightSearch.to },
          duration: '6h 35m',
          price: 349,
          stops: 0,
          class: 'Economy'
        },
        {
          id: '3',
          airline: 'United Airlines',
          flightNumber: 'UA 9012',
          departure: { airport: 'JFK', time: '19:10', city: flightSearch.from },
          arrival: { airport: 'LAX', time: '22:30', city: flightSearch.to },
          duration: '6h 20m',
          price: 279,
          stops: 0,
          class: 'Economy'
        }
      ];

      setFlights(mockFlights);
      toast.success('Flights found!');
    } catch (error) {
      toast.error('Failed to search flights');
    } finally {
      setIsSearchingFlights(false);
    }
  };

  const searchHotels = async () => {
    if (!hotelSearch.destination || !hotelSearch.checkin || !hotelSearch.checkout) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSearchingHotels(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockHotels: HotelResult[] = [
        {
          id: '1',
          name: 'Grand Plaza Hotel',
          rating: 4.5,
          location: 'Downtown',
          price: 189,
          amenities: ['Wifi', 'Pool', 'Gym', 'Restaurant'],
          image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&h=200&fit=crop',
          description: 'Luxury hotel in the heart of the city with stunning views.'
        },
        {
          id: '2',
          name: 'Comfort Inn & Suites',
          rating: 4.2,
          location: 'Airport Area',
          price: 129,
          amenities: ['Wifi', 'Breakfast', 'Parking', 'Shuttle'],
          image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=300&h=200&fit=crop',
          description: 'Comfortable stay with complimentary breakfast and airport shuttle.'
        },
        {
          id: '3',
          name: 'Boutique City Hotel',
          rating: 4.8,
          location: 'Arts District',
          price: 249,
          amenities: ['Wifi', 'Spa', 'Rooftop Bar', 'Concierge'],
          image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=300&h=200&fit=crop',
          description: 'Stylish boutique hotel with personalized service and modern amenities.'
        }
      ];

      setHotels(mockHotels);
      toast.success('Hotels found!');
    } catch (error) {
      toast.error('Failed to search hotels');
    } finally {
      setIsSearchingHotels(false);
    }
  };

  const bookFlight = (flight: Flight) => {
    setSelectedFlight(flight);
    toast.success(`Flight ${flight.flightNumber} selected! You can now save your trip.`);
  };

  const bookHotel = (hotel: HotelResult) => {
    setSelectedHotel(hotel);
    toast.success(`${hotel.name} selected! You can now save your trip.`);
  };

  const bookCar = (car: { id: string; model: string; company: string; price: number; type: string }) => {
    setSelectedCar(car);
    toast.success(`${car.model} selected! You can now save your trip.`);
  };

  const saveTrip = () => {
    if (!selectedFlight && !selectedHotel && !selectedCar) {
      toast.error('Please select at least one booking option before saving your trip');
      return;
    }

    // Create itinerary items from selected bookings
    const itinerary = [];
    
    if (selectedFlight) {
      itinerary.push({
        id: `flight-${selectedFlight.id}`,
        day: 1,
        time: selectedFlight.departure.time,
        activity: `Flight: ${selectedFlight.airline} ${selectedFlight.flightNumber}`,
        location: `${selectedFlight.departure.city} to ${selectedFlight.arrival.city}`,
        cost: selectedFlight.price
      });
    }

    if (selectedHotel) {
      itinerary.push({
        id: `hotel-${selectedHotel.id}`,
        day: 1,
        time: '15:00',
        activity: `Hotel: ${selectedHotel.name}`,
        location: selectedHotel.location,
        cost: selectedHotel.price
      });
    }

    if (selectedCar) {
      itinerary.push({
        id: `car-${selectedCar.id}`,
        day: 1,
        time: '10:00',
        activity: `Car Rental: ${selectedCar.model}`,
        location: carSearch.location,
        cost: selectedCar.price
      });
    }

    // Determine trip details
    const destination = selectedHotel?.location || selectedFlight?.arrival.city || carSearch.location || 'Unknown';
    const startDate = selectedFlight?.departure.time ? flightSearch.departure : hotelSearch.checkin || carSearch.pickup || new Date().toISOString().split('T')[0];
    const endDate = flightSearch.return || hotelSearch.checkout || carSearch.dropoff || startDate;
    const totalCost = itinerary.reduce((sum, item) => sum + item.cost, 0);

    // Create trip title
    let title = 'My Travel Trip';
    if (selectedFlight) {
      title = `Trip to ${selectedFlight.arrival.city}`;
    } else if (selectedHotel) {
      title = `Trip to ${selectedHotel.location}`;
    } else if (selectedCar) {
      title = `Trip to ${carSearch.location}`;
    }

    addTrip({
      title,
      destination,
      startDate,
      endDate,
      budget: totalCost,
      status: 'planning',
      itinerary
    });

    toast.success('Trip saved successfully!');
    
    // Reset selections
    setSelectedFlight(null);
    setSelectedHotel(null);
    setSelectedCar(null);
  };

  const searchCars = async () => {
    if (!carSearch.location || !carSearch.pickup || !carSearch.dropoff) {
      toast.error('Please fill in all required fields');
      return;
    }
    setIsSearchingCars(true);
    try {
      await new Promise(r => setTimeout(r, 1200));
      setCars([
        { id: 'c1', model: 'Compact X', company: 'RentCo', price: 39, type: 'Compact' },
        { id: 'c2', model: 'SUV Pro', company: 'AutoHire', price: 65, type: 'SUV' },
        { id: 'c3', model: 'City Eco', company: 'GreenGo', price: 29, type: 'Economy' },
      ]);
      toast.success('Cars found!');
    } catch {
      toast.error('Failed to search cars');
    } finally {
      setIsSearchingCars(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Book Your Travel</h1>
          <p className="text-gray-600">Find and book flights, hotels, and more</p>
          
          {/* Selected Items Summary */}
          {(selectedFlight || selectedHotel || selectedCar) && (
            <Card className="mt-4 bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Save className="w-5 h-5" />
                  Selected Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {selectedFlight && (
                    <div className="flex items-center justify-between bg-white p-3 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Plane className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="font-medium">{selectedFlight.airline} {selectedFlight.flightNumber}</p>
                          <p className="text-sm text-gray-600">{selectedFlight.departure.city} → {selectedFlight.arrival.city}</p>
                        </div>
                      </div>
                      <p className="font-bold text-green-600">${selectedFlight.price}</p>
                    </div>
                  )}
                  
                  {selectedHotel && (
                    <div className="flex items-center justify-between bg-white p-3 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Hotel className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="font-medium">{selectedHotel.name}</p>
                          <p className="text-sm text-gray-600">{selectedHotel.location}</p>
                        </div>
                      </div>
                      <p className="font-bold text-green-600">${selectedHotel.price}/night</p>
                    </div>
                  )}
                  
                  {selectedCar && (
                    <div className="flex items-center justify-between bg-white p-3 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Car className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="font-medium">{selectedCar.model}</p>
                          <p className="text-sm text-gray-600">{selectedCar.company} • {selectedCar.type}</p>
                        </div>
                      </div>
                      <p className="font-bold text-green-600">${selectedCar.price}/day</p>
                    </div>
                  )}
                </div>
                
                <div className="mt-4 pt-4 border-t border-blue-200">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold">Total Estimated Cost:</span>
                    <span className="text-xl font-bold text-green-600">
                      ${(selectedFlight?.price || 0) + (selectedHotel?.price || 0) + (selectedCar?.price || 0)}
                    </span>
                  </div>
                  <Button onClick={saveTrip} className="w-full bg-blue-600 hover:bg-blue-700">
                    <Save className="w-4 h-4 mr-2" />
                    Save Trip
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="flights" className="flex items-center gap-2">
              <Plane className="w-4 h-4" />
              Flights
            </TabsTrigger>
            <TabsTrigger value="hotels" className="flex items-center gap-2">
              <Hotel className="w-4 h-4" />
              Hotels
            </TabsTrigger>
            <TabsTrigger value="cars" className="flex items-center gap-2">
              <Car className="w-4 h-4" />
              Car Rentals
            </TabsTrigger>
            <TabsTrigger value="currency" className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Currency
            </TabsTrigger>
          </TabsList>

          {/* Flights Tab */}
          <TabsContent value="flights">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Flight Search Form */}
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Search className="w-5 h-5" />
                    Search Flights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="from">From</Label>
                      <Input
                        id="from"
                        placeholder="New York"
                        value={flightSearch.from}
                        onChange={(e) => setFlightSearch(prev => ({ ...prev, from: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="to">To</Label>
                      <Input
                        id="to"
                        placeholder="Los Angeles"
                        value={flightSearch.to}
                        onChange={(e) => setFlightSearch(prev => ({ ...prev, to: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="departure">Departure</Label>
                      <Input
                        id="departure"
                        type="date"
                        value={flightSearch.departure}
                        onChange={(e) => setFlightSearch(prev => ({ ...prev, departure: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="return">Return (Optional)</Label>
                      <Input
                        id="return"
                        type="date"
                        value={flightSearch.return}
                        onChange={(e) => setFlightSearch(prev => ({ ...prev, return: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="passengers">Passengers</Label>
                      <Input
                        id="passengers"
                        type="number"
                        min="1"
                        max="9"
                        value={flightSearch.passengers}
                        onChange={(e) => setFlightSearch(prev => ({ ...prev, passengers: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="class">Class</Label>
                      <select 
                        className="w-full p-2 border rounded-md"
                        value={flightSearch.class}
                        onChange={(e) => setFlightSearch(prev => ({ ...prev, class: e.target.value }))}
                      >
                        <option value="economy">Economy</option>
                        <option value="premium">Premium Economy</option>
                        <option value="business">Business</option>
                        <option value="first">First Class</option>
                      </select>
                    </div>
                  </div>

                  <Button 
                    onClick={searchFlights} 
                    className="w-full" 
                    disabled={isSearchingFlights}
                  >
                    {isSearchingFlights ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Searching...
                      </>
                    ) : (
                      'Search Flights'
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Flight Results */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Flight Results</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {flights.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <Plane className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>Search for flights to see results</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {flights.map((flight) => (
                          <div key={flight.id} className="border rounded-lg p-4">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Plane className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                  <h3 className="font-semibold">{flight.airline}</h3>
                                  <p className="text-sm text-gray-600">{flight.flightNumber}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-2xl font-bold text-green-600">${flight.price}</p>
                                <p className="text-sm text-gray-600">per person</p>
                              </div>
                            </div>

                            <div className="flex items-center justify-between mb-4">
                              <div className="text-center">
                                <p className="font-semibold text-lg">{flight.departure.time}</p>
                                <p className="text-sm text-gray-600">{flight.departure.airport}</p>
                                <p className="text-xs text-gray-500">{flight.departure.city}</p>
                              </div>
                              
                              <div className="flex-1 mx-4">
                                <div className="flex items-center justify-center">
                                  <div className="flex-1 border-t border-gray-300"></div>
                                  <div className="px-3 text-center">
                                    <Clock className="w-4 h-4 mx-auto mb-1 text-gray-400" />
                                    <p className="text-xs text-gray-600">{flight.duration}</p>
                                    <p className="text-xs text-gray-500">
                                      {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
                                    </p>
                                  </div>
                                  <div className="flex-1 border-t border-gray-300"></div>
                                </div>
                              </div>

                              <div className="text-center">
                                <p className="font-semibold text-lg">{flight.arrival.time}</p>
                                <p className="text-sm text-gray-600">{flight.arrival.airport}</p>
                                <p className="text-xs text-gray-500">{flight.arrival.city}</p>
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <Badge variant="outline">{flight.class}</Badge>
                              <Button onClick={() => bookFlight(flight)}>
                                Book Flight
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Hotels Tab */}
          <TabsContent value="hotels">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Hotel Search Form */}
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Search className="w-5 h-5" />
                    Search Hotels
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="destination">Destination</Label>
                    <Input
                      id="destination"
                      placeholder="Los Angeles, CA"
                      value={hotelSearch.destination}
                      onChange={(e) => setHotelSearch(prev => ({ ...prev, destination: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="checkin">Check-in</Label>
                      <Input
                        id="checkin"
                        type="date"
                        value={hotelSearch.checkin}
                        onChange={(e) => setHotelSearch(prev => ({ ...prev, checkin: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="checkout">Check-out</Label>
                      <Input
                        id="checkout"
                        type="date"
                        value={hotelSearch.checkout}
                        onChange={(e) => setHotelSearch(prev => ({ ...prev, checkout: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="guests">Guests</Label>
                      <Input
                        id="guests"
                        type="number"
                        min="1"
                        max="8"
                        value={hotelSearch.guests}
                        onChange={(e) => setHotelSearch(prev => ({ ...prev, guests: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="rooms">Rooms</Label>
                      <Input
                        id="rooms"
                        type="number"
                        min="1"
                        max="5"
                        value={hotelSearch.rooms}
                        onChange={(e) => setHotelSearch(prev => ({ ...prev, rooms: e.target.value }))}
                      />
                    </div>
                  </div>

                  <Button 
                    onClick={searchHotels} 
                    className="w-full" 
                    disabled={isSearchingHotels}
                  >
                    {isSearchingHotels ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Searching...
                      </>
                    ) : (
                      'Search Hotels'
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Hotel Results */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Hotel Results</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {hotels.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <Hotel className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>Search for hotels to see results</p>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {hotels.map((hotel) => (
                          <div key={hotel.id} className="border rounded-lg p-4">
                            <div className="flex gap-4">
                              <img 
                                src={hotel.image} 
                                alt={hotel.name}
                                className="w-32 h-24 object-cover rounded-lg"
                              />
                              
                              <div className="flex-1">
                                <div className="flex items-start justify-between mb-2">
                                  <div>
                                    <h3 className="font-semibold text-lg">{hotel.name}</h3>
                                    <div className="flex items-center gap-2 mb-1">
                                      <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (
                                          <Star 
                                            key={i} 
                                            className={`w-4 h-4 ${i < Math.floor(hotel.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                                          />
                                        ))}
                                      </div>
                                      <span className="text-sm text-gray-600">{hotel.rating}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-sm text-gray-600 mb-2">
                                      <MapPin className="w-3 h-3" />
                                      {hotel.location}
                                    </div>
                                  </div>
                                  
                                  <div className="text-right">
                                    <p className="text-2xl font-bold text-green-600">${hotel.price}</p>
                                    <p className="text-sm text-gray-600">per night</p>
                                  </div>
                                </div>

                                <p className="text-sm text-gray-600 mb-3">{hotel.description}</p>

                                <div className="flex items-center justify-between">
                                  <div className="flex flex-wrap gap-2">
                                    {hotel.amenities.map((amenity, index) => (
                                      <Badge key={index} variant="secondary" className="text-xs">
                                        {amenity === 'Wifi' && <Wifi className="w-3 h-3 mr-1" />}
                                        {amenity === 'Parking' && <Car className="w-3 h-3 mr-1" />}
                                        {amenity === 'Breakfast' && <Coffee className="w-3 h-3 mr-1" />}
                                        {amenity}
                                      </Badge>
                                    ))}
                                  </div>
                                  
                                  <Button onClick={() => bookHotel(hotel)}>
                                    Book Hotel
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        {/* Cars Tab */}
        <TabsContent value="cars">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Car Search Form */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="w-5 h-5" />
                  Search Car Rentals
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="car-location">Pickup Location</Label>
                  <Input id="car-location" placeholder="Los Angeles, CA" value={carSearch.location} onChange={(e) => setCarSearch(prev => ({ ...prev, location: e.target.value }))} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="pickup">Pickup</Label>
                    <Input id="pickup" type="date" value={carSearch.pickup} onChange={(e) => setCarSearch(prev => ({ ...prev, pickup: e.target.value }))} />
                  </div>
                  <div>
                    <Label htmlFor="dropoff">Drop-off</Label>
                    <Input id="dropoff" type="date" value={carSearch.dropoff} onChange={(e) => setCarSearch(prev => ({ ...prev, dropoff: e.target.value }))} />
                  </div>
                </div>
                <Button onClick={searchCars} className="w-full" disabled={isSearchingCars}>
                  {isSearchingCars ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Searching...
                    </>
                  ) : 'Search Cars'}
                </Button>
              </CardContent>
            </Card>

            {/* Car Results */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Car Results</CardTitle>
                </CardHeader>
                <CardContent>
                  {cars.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Car className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>Search for cars to see results</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cars.map((car) => (
                        <div key={car.id} className="border rounded-lg p-4 flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold">{car.model}</h3>
                            <p className="text-sm text-gray-600">{car.company} • {car.type}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-green-600">${car.price}/day</p>
                            <Button className="mt-2" onClick={() => bookCar(car)}>Rent Car</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
        
        {/* Currency Converter Tab */}
        <TabsContent value="currency">
          <div className="bg-white rounded-lg p-4">
            <CurrencyConverter />
          </div>
        </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}