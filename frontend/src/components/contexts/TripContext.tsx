import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Trip {
  id: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  status: 'planning' | 'booked' | 'completed';
  itinerary: ItineraryItem[];
}

interface ItineraryItem {
  id: string;
  day: number;
  time: string;
  activity: string;
  location: string;
  cost: number;
}

interface TripContextType {
  trips: Trip[];
  currentTrip: Trip | null;
  addTrip: (trip: Omit<Trip, 'id'>) => void;
  updateTrip: (id: string, trip: Partial<Trip>) => void;
  deleteTrip: (id: string) => void;
  setCurrentTrip: (trip: Trip | null) => void;
  generateItinerary: (destination: string, days: number, budget: number) => Promise<ItineraryItem[]>;
}

const TripContext = createContext<TripContextType | undefined>(undefined);

export const useTrips = () => {
  const context = useContext(TripContext);
  if (context === undefined) {
    throw new Error('useTrips must be used within a TripProvider');
  }
  return context;
};

export const TripProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [trips, setTrips] = useState<Trip[]>(() => {
    const savedTrips = localStorage.getItem('trips');
    return savedTrips ? JSON.parse(savedTrips) : [];
  });
  const [currentTrip, setCurrentTrip] = useState<Trip | null>(null);

  const addTrip = (trip: Omit<Trip, 'id'>) => {
    const newTrip = { ...trip, id: Date.now().toString() };
    const updatedTrips = [...trips, newTrip];
    setTrips(updatedTrips);
    localStorage.setItem('trips', JSON.stringify(updatedTrips));
  };

  const updateTrip = (id: string, updatedTrip: Partial<Trip>) => {
    const updatedTrips = trips.map(trip => 
      trip.id === id ? { ...trip, ...updatedTrip } : trip
    );
    setTrips(updatedTrips);
    localStorage.setItem('trips', JSON.stringify(updatedTrips));
  };

  const deleteTrip = (id: string) => {
    const updatedTrips = trips.filter(trip => trip.id !== id);
    setTrips(updatedTrips);
    localStorage.setItem('trips', JSON.stringify(updatedTrips));
  };

  const generateItinerary = async (destination: string, days: number, budget: number): Promise<ItineraryItem[]> => {
    // Simulate AI-generated itinerary
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const activities = [
      'Visit local museum', 'Explore city center', 'Try local cuisine', 'Visit landmarks',
      'Shopping district tour', 'Cultural experience', 'Nature walk', 'Photography session',
      'Local market visit', 'Historical site tour', 'Art gallery visit', 'Scenic viewpoint'
    ];

    const locations = [
      'Downtown', 'Old Town', 'City Center', 'Waterfront', 'Historic District',
      'Cultural Quarter', 'Shopping District', 'Park Area', 'Museum District'
    ];

    const itinerary: ItineraryItem[] = [];
    const dailyBudget = budget / days;

    for (let day = 1; day <= days; day++) {
      const activitiesPerDay = Math.floor(Math.random() * 3) + 2; // 2-4 activities per day
      
      for (let i = 0; i < activitiesPerDay; i++) {
        const hour = 9 + i * 3; // Start at 9 AM, 3 hours apart
        itinerary.push({
          id: `${day}-${i}`,
          day,
          time: `${hour}:00`,
          activity: activities[Math.floor(Math.random() * activities.length)],
          location: locations[Math.floor(Math.random() * locations.length)],
          cost: Math.floor(Math.random() * (dailyBudget / activitiesPerDay))
        });
      }
    }

    return itinerary;
  };

  return (
    <TripContext.Provider value={{
      trips,
      currentTrip,
      addTrip,
      updateTrip,
      deleteTrip,
      setCurrentTrip,
      generateItinerary
    }}>
      {children}
    </TripContext.Provider>
  );
};