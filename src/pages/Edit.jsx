import React from "react";
import { useParams } from "react-router-dom"; // instead of next/navigation
import { AlertTriangle } from "lucide-react";
import { useTrips } from "@/contexts/TripContext";
import TripForm from "@/components/TripForm";
import Navbar from "@/components/Navbar";
import { Card, CardContent} from "@/components/ui/card";

const Edit = () => {
  const { id } = useParams(); // from react-router
  const tripId = parseInt(id, 10);
  const { getTripById, updateTrip, loading } = useTrips();

  const trip = getTripById(tripId);

  const handleUpdateTrip = (tripData) => {
    updateTrip(tripId, tripData);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading trip...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8 max-w-2xl">
          <Card>
            <CardContent className="p-8 text-center">
              <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-2">Trip Not Found</h2>
              <p className="text-muted-foreground">
                The trip you're looking for doesn't exist or may have been deleted.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <TripForm trip={trip} onSubmit={handleUpdateTrip} isEditing={true} />
    </div>
  );
};

export default Edit;
