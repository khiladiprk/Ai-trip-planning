export type FlightData = {
  id: string;
  airline: string;
  departure: string;
  arrival: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  price: number;
  logo?: string;
};

export type HotelData = {
  id: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  distance?: string;
  amenities?: string[];
  image: string;
};

export type CarRentalData = {
  id: string;
  model: string;
  company: string;
  price: number;
  type: string;
  image: string;
  passengers: number;
  transmission: string;
};

export async function searchFlights(from: string, to: string, date: string): Promise<FlightData[]> {
  await new Promise(r => setTimeout(r, 500));
  return [
    {
      id: 'FL-1',
      airline: 'Air Sample',
      departure: from,
      arrival: to,
      departureTime: '08:00',
      arrivalTime: '14:20',
      duration: '6h 20m',
      stops: 0,
      price: 499,
      logo: '✈️',
    },
  ];
}

export async function searchHotels(destination: string, checkin: string, checkout: string): Promise<HotelData[]> {
  await new Promise(r => setTimeout(r, 500));
  return [
    {
      id: 'HT-1',
      name: 'Sample Hotel',
      location: destination,
      price: 129,
      rating: 4.3,
      distance: '0.5 mi from center',
      amenities: ['WiFi', 'Breakfast', 'Gym'],
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600',
    },
  ];
}

export async function searchCarRentals(location: string, pickup: string, dropoff: string): Promise<CarRentalData[]> {
  await new Promise(r => setTimeout(r, 500));
  return [
    { id: 'CR-1', model: 'Compact X', company: 'RentCo', price: 39, type: 'Compact', image: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=300', passengers: 4, transmission: 'Automatic' },
  ];
}


