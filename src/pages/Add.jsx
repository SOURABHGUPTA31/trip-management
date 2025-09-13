import React from "react";
import { useTrips } from "../contexts/TripContext"; // adjust path if needed
import TripForm from "../components/TripForm";
import Navbar from "../components/Navbar";

const AddTripPage = () => {
  const { addTrip } = useTrips();

  const handleAddTrip = (tripData) => {
    addTrip(tripData);
  };

  return (
    <div className="min-h-screen bg-background">
      <TripForm onSubmit={handleAddTrip} />
    </div>
  );
};

export default AddTripPage;
