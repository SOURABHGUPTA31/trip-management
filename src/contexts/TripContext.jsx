import React, { createContext, useContext, useState, useEffect } from "react";
import { tripsData, getNextId } from "../data/trips";

const TripContext = createContext(undefined);

export function TripProvider({ children }) {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTrips = localStorage.getItem("trips");
      if (savedTrips) {
        try {
          const parsedTrips = JSON.parse(savedTrips);
          setTrips(parsedTrips);
        } catch (error) {
          console.error("Error parsing saved trips:", error);
          setTrips(tripsData);
        }
      } else {
        setTrips(tripsData);
      }
    } else {
      setTrips(tripsData);
    }
    setLoading(false);
  }, []);


  useEffect(() => {
    if (!loading && typeof window !== "undefined") {
      localStorage.setItem("trips", JSON.stringify(trips));
    }
  }, [trips, loading]);

  const addTrip = (tripData) => {
    const newTrip = {
      id: getNextId(trips),
      ...tripData,
    };
    setTrips((prevTrips) => [...prevTrips, newTrip]);
  };

  const updateTrip = (id, tripData) => {
    setTrips((prevTrips) =>
      prevTrips.map((trip) => (trip.id === id ? { id, ...tripData } : trip))
    );
  };

  const deleteTrip = (id) => {
    setTrips((prevTrips) => prevTrips.filter((trip) => trip.id !== id));
  };

  const getTripById = (id) => {
    return trips.find((trip) => trip.id === id);
  };

  const value = {
    trips,
    addTrip,
    updateTrip,
    deleteTrip,
    getTripById,
    loading,
  };

  return <TripContext.Provider value={value}>{children}</TripContext.Provider>;
}

export function useTrips() {
  const context = useContext(TripContext);
  if (context === undefined) {
    throw new Error("useTrips must be used within a TripProvider");
  }
  return context;
}
