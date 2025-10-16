import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plane, Hotel, Car } from 'lucide-react';
import { searchFlights, searchHotels, searchCarRentals } from '../lib/api';
import FlightResults from '@/components/FlightResults';
import HotelResults from '@/components/HotelResults';
import CarRentalResults from '@/components/CarRentalResults';

export default function BookingInterface() {
  const [activeTab, setActiveTab] = useState('flights');
  const [flightResults, setFlightResults] = useState([]);
  const [hotelResults, setHotelResults] = useState([]);
  const [carResults, setCarResults] = useState([]);
  const [loading, setLoading] = useState({ flights: false, hotels: false, cars: false });

  // Flight search form state
  const [flightForm, setFlightForm] = useState({
    from: 'New York',
    to: 'Paris',
    departureDate: '',
    returnDate: '',
    passengers: '1'
  });

  // Hotel search form state
  const [hotelForm, setHotelForm] = useState({
    destination: 'Paris',
    checkinDate: '',
    checkoutDate: '',
    guests: '2',
    rooms: '1'
  });

  // Car rental form state
  const [carForm, setCarForm] = useState({
    location: 'Paris',
    pickupDate: '',
    dropoffDate: '',
    pickupTime: '10:00',
    dropoffTime: '10:00'
  });

  const handleFlightSearch = async () => {
    if (!flightForm.from || !flightForm.to || !flightForm.departureDate) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(prev => ({ ...prev, flights: true }));
    
    try {
      const results = await searchFlights(flightForm.from, flightForm.to, flightForm.departureDate);
      setFlightResults(results);
    } catch (error) {
      console.error('Flight search error:', error);
      alert('An error occurred while searching flights.');
    } finally {
      setLoading(prev => ({ ...prev, flights: false }));
    }
  };

  const handleHotelSearch = async () => {
    if (!hotelForm.destination || !hotelForm.checkinDate || !hotelForm.checkoutDate) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(prev => ({ ...prev, hotels: true }));
    
    try {
      const results = await searchHotels(hotelForm.destination, hotelForm.checkinDate, hotelForm.checkoutDate);
      setHotelResults(results);
    } catch (error) {
      console.error('Hotel search error:', error);
      alert('An error occurred while searching hotels.');
    } finally {
      setLoading(prev => ({ ...prev, hotels: false }));
    }
  };

  const handleCarSearch = async () => {
    if (!carForm.location || !carForm.pickupDate || !carForm.dropoffDate) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(prev => ({ ...prev, cars: true }));
    
    try {
      const results = await searchCarRentals(carForm.location, carForm.pickupDate, carForm.dropoffDate);
      setCarResults(results);
    } catch (error) {
      console.error('Car search error:', error);
      alert('An error occurred while searching car rentals.');
    } finally {
      setLoading(prev => ({ ...prev, cars: false }));
    }
  };

  const handleBookFlight = (flight: any) => {
    alert(`Flight Selected!\n\n${flight.airline}\n${flight.departure} → ${flight.arrival}\nPrice: $${flight.price}\n\nRedirecting to booking page...`);
  };

  const handleBookHotel = (hotel: any) => {
    alert(`Hotel Selected!\n\n${hotel.name}\n${hotel.location}\nPrice: $${hotel.price}/night\nRating: ${hotel.rating}⭐\n\nRedirecting to booking page...`);
  };

  const handleBookCar = (car: any) => {
    alert(`Car Selected!\n\n${car.model}\nCompany: ${car.company}\nPrice: $${car.price}/day\nType: ${car.type}\n\nRedirecting to booking page...`);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Book Your Travel
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Find and book flights, hotels, and car rentals all in one place
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="flights" className="flex items-center space-x-2">
            <Plane className="w-4 h-4" />
            <span>Flights</span>
          </TabsTrigger>
          <TabsTrigger value="hotels" className="flex items-center space-x-2">
            <Hotel className="w-4 h-4" />
            <span>Hotels</span>
          </TabsTrigger>
          <TabsTrigger value="cars" className="flex items-center space-x-2">
            <Car className="w-4 h-4" />
            <span>Car Rental</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="flights" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Plane className="w-5 h-5 text-blue-600" />
                <span>Search Flights</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="from">From</Label>
                  <Input
                    id="from"
                    placeholder="New York"
                    value={flightForm.from}
                    onChange={(e) => setFlightForm(prev => ({ ...prev, from: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="to">To</Label>
                  <Input
                    id="to"
                    placeholder="Paris"
                    value={flightForm.to}
                    onChange={(e) => setFlightForm(prev => ({ ...prev, to: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="departure">Departure</Label>
                  <Input
                    id="departure"
                    type="date"
                    value={flightForm.departureDate}
                    onChange={(e) => setFlightForm(prev => ({ ...prev, departureDate: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="return">Return (Optional)</Label>
                  <Input
                    id="return"
                    type="date"
                    value={flightForm.returnDate}
                    onChange={(e) => setFlightForm(prev => ({ ...prev, returnDate: e.target.value }))}
                  />
                </div>
              </div>
              <div className="flex items-end space-x-4">
                <div className="space-y-2">
                  <Label htmlFor="passengers">Passengers</Label>
                  <Select value={flightForm.passengers} onValueChange={(value) => setFlightForm(prev => ({ ...prev, passengers: value }))}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6].map(num => (
                        <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button 
                  onClick={handleFlightSearch}
                  disabled={loading.flights}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {loading.flights ? 'Searching...' : 'Search Flights'}
                </Button>
              </div>
            </CardContent>
          </Card>

          <FlightResults 
            flights={flightResults} 
            loading={loading.flights} 
            onBook={handleBookFlight}
          />
        </TabsContent>

        <TabsContent value="hotels" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Hotel className="w-5 h-5 text-green-600" />
                <span>Search Hotels</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="destination">Destination</Label>
                  <Input
                    id="destination"
                    placeholder="Paris"
                    value={hotelForm.destination}
                    onChange={(e) => setHotelForm(prev => ({ ...prev, destination: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkin">Check-in</Label>
                  <Input
                    id="checkin"
                    type="date"
                    value={hotelForm.checkinDate}
                    onChange={(e) => setHotelForm(prev => ({ ...prev, checkinDate: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkout">Check-out</Label>
                  <Input
                    id="checkout"
                    type="date"
                    value={hotelForm.checkoutDate}
                    onChange={(e) => setHotelForm(prev => ({ ...prev, checkoutDate: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guests">Guests</Label>
                  <Select value={hotelForm.guests} onValueChange={(value) => setHotelForm(prev => ({ ...prev, guests: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6].map(num => (
                        <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex items-end space-x-4">
                <div className="space-y-2">
                  <Label htmlFor="rooms">Rooms</Label>
                  <Select value={hotelForm.rooms} onValueChange={(value) => setHotelForm(prev => ({ ...prev, rooms: value }))}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4].map(num => (
                        <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button 
                  onClick={handleHotelSearch}
                  disabled={loading.hotels}
                  className="bg-green-600 hover:bg-green-700"
                >
                  {loading.hotels ? 'Searching...' : 'Search Hotels'}
                </Button>
              </div>
            </CardContent>
          </Card>

          <HotelResults 
            hotels={hotelResults} 
            loading={loading.hotels} 
            onBook={handleBookHotel}
          />
        </TabsContent>

        <TabsContent value="cars" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Car className="w-5 h-5 text-purple-600" />
                <span>Search Car Rentals</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Pickup Location</Label>
                  <Input
                    id="location"
                    placeholder="Paris"
                    value={carForm.location}
                    onChange={(e) => setCarForm(prev => ({ ...prev, location: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pickup-date">Pickup Date</Label>
                  <Input
                    id="pickup-date"
                    type="date"
                    value={carForm.pickupDate}
                    onChange={(e) => setCarForm(prev => ({ ...prev, pickupDate: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dropoff-date">Drop-off Date</Label>
                  <Input
                    id="dropoff-date"
                    type="date"
                    value={carForm.dropoffDate}
                    onChange={(e) => setCarForm(prev => ({ ...prev, dropoffDate: e.target.value }))}
                  />
                </div>
              </div>
              <div className="flex items-end space-x-4">
                <div className="space-y-2">
                  <Label htmlFor="pickup-time">Pickup Time</Label>
                  <Input
                    id="pickup-time"
                    type="time"
                    value={carForm.pickupTime}
                    onChange={(e) => setCarForm(prev => ({ ...prev, pickupTime: e.target.value }))}
                    className="w-32"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dropoff-time">Drop-off Time</Label>
                  <Input
                    id="dropoff-time"
                    type="time"
                    value={carForm.dropoffTime}
                    onChange={(e) => setCarForm(prev => ({ ...prev, dropoffTime: e.target.value }))}
                    className="w-32"
                  />
                </div>
                <Button 
                  onClick={handleCarSearch}
                  disabled={loading.cars}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  {loading.cars ? 'Searching...' : 'Search Cars'}
                </Button>
              </div>
            </CardContent>
          </Card>

          <CarRentalResults 
            cars={carResults} 
            loading={loading.cars} 
            onBook={handleBookCar}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}