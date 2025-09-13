import React from "react";
import { MapPin, DollarSign, Edit, Plus, Calendar } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import DeleteConfirmDialog from "./DeleteConfirmDialog";
import { Link } from "react-router-dom";

const TripList = ({ trips, onDeleteTrip }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "PLANNED":
        return "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800";
      case "ONGOING":
        return "bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800";
      case "COMPLETED":
        return "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900/20 dark:text-gray-400 dark:border-gray-800";
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const calculateDuration = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  if (trips.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
          <MapPin className="h-10 w-10 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">No trips found</h3>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Start planning your next adventure! Create your first trip to begin tracking your travel experiences.
        </p>
        <Link to="/add">
          <Button size="lg" className="gap-2">
            <Plus className="h-4 w-4" />
            Add Your First Trip
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Desktop Table View */}
      <div className="hidden lg:block">
        <div className="bg-card rounded-lg border overflow-hidden shadow-sm">
          <table className="w-full">
            <thead className="bg-muted/50 border-b">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Destination</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Dates</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Duration</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Price</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {trips.map((trip) => (
                <tr key={trip.id} className="hover:bg-muted/25 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                        <MapPin className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                        {trip.destination}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="text-foreground font-medium">{formatDate(trip.startDate)}</div>
                      <div className="text-muted-foreground">to {formatDate(trip.endDate)}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-foreground font-medium">
                      {calculateDuration(trip.startDate, trip.endDate)} days
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 text-muted-foreground mr-1" />
                      <span className="font-semibold text-foreground">{trip.price.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="outline" className={getStatusColor(trip.status)}>
                      {trip.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end space-x-2">
                      <Link to={`/edit/${trip.id}`}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="hover:bg-primary hover:text-primary-foreground bg-transparent"
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                      </Link>
                      <DeleteConfirmDialog
                        tripDestination={trip.destination}
                        onConfirm={() => onDeleteTrip(trip.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden grid gap-4">
        {trips.map((trip) => (
          <Card
            key={trip.id}
            className="hover:shadow-lg transition-all duration-200 border-l-4 border-l-primary/20 hover:border-l-primary"
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                    <MapPin className="h-4 w-4 text-primary" />
                  </div>
                  {trip.destination}
                </CardTitle>
                <Badge variant="outline" className={getStatusColor(trip.status)}>
                  {trip.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 mr-2 flex-shrink-0" />
                <span>
                  {formatDate(trip.startDate)} - {formatDate(trip.endDate)} (
                  {calculateDuration(trip.startDate, trip.endDate)} days)
                </span>
              </div>
              <div className="flex items-center text-sm">
                <DollarSign className="h-4 w-4 text-muted-foreground mr-2 flex-shrink-0" />
                <span className="font-semibold text-foreground">${trip.price.toLocaleString()}</span>
              </div>
            </CardContent>
            <CardFooter className="pt-3 flex space-x-2">
              <Link to={`/edit/${trip.id}`} className="flex-1">
                <Button
                  variant="outline"
                  className="w-full hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </Link>
              <div className="flex-1">
                <DeleteConfirmDialog
                  tripDestination={trip.destination}
                  onConfirm={() => onDeleteTrip(trip.id)}
                  trigger={
                    <Button
                      variant="outline"
                      className="w-full text-destructive hover:text-destructive-foreground hover:bg-destructive bg-transparent"
                    >
                      <MapPin className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                  }
                />
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TripList;
