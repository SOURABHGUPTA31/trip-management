import React, { useState, useEffect } from "react";
import { useTrips } from "../contexts/TripContext"; // adjust relative path
import Navbar from "../components/Navbar";
import TripList from "../components/TripList";
import SearchFilter from "../components/SearchFilter";
import Pagination from "../components/Pagination";

const Dashboard = () => {
  const { trips, deleteTrip, loading } = useTrips();
  const [filteredTrips, setFilteredTrips] = useState(trips);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("startDate");
  const [sortOrder, setSortOrder] = useState("asc");

  const tripsPerPage = 6;

  // Filter + Search + Sort
  useEffect(() => {
    let filtered = [...trips];

    if (searchTerm) {
      filtered = filtered.filter((trip) =>
        trip.destination.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== "ALL") {
      filtered = filtered.filter((trip) => trip.status === statusFilter);
    }

    filtered.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      if (sortBy === "price") {
        aValue = Number(aValue);
        bValue = Number(bValue);
      } else if (sortBy === "startDate") {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      return sortOrder === "asc"
        ? aValue > bValue
          ? 1
          : -1
        : aValue < bValue
        ? 1
        : -1;
    });

    setFilteredTrips(filtered);
    setCurrentPage(1);
  }, [trips, searchTerm, statusFilter, sortBy, sortOrder]);

  // Pagination logic
  const indexOfLastTrip = currentPage * tripsPerPage;
  const indexOfFirstTrip = indexOfLastTrip - tripsPerPage;
  const currentTrips = filteredTrips.slice(indexOfFirstTrip, indexOfLastTrip);
  const totalPages = Math.ceil(filteredTrips.length / tripsPerPage);

  // Stats
  const totalTrips = trips.length;
  const averagePrice =
    trips.length > 0
      ? Math.round(trips.reduce((sum, trip) => sum + trip.price, 0) / trips.length)
      : 0;
  const plannedTrips = trips.filter((trip) => trip.status === "PLANNED").length;
  const ongoingTrips = trips.filter((trip) => trip.status === "ONGOING").length;
  const completedTrips = trips.filter((trip) => trip.status === "COMPLETED").length;

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading trips...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">

      <div className="container mx-auto px-4 py-8">
        {/* Summary Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="bg-card rounded-lg border p-4">
            <h3 className="text-sm font-medium text-muted-foreground">Total Trips</h3>
            <p className="text-2xl font-bold text-foreground">{totalTrips}</p>
          </div>
          <div className="bg-card rounded-lg border p-4">
            <h3 className="text-sm font-medium text-muted-foreground">Average Price</h3>
            <p className="text-2xl font-bold text-foreground">${averagePrice}</p>
          </div>
          <div className="bg-card rounded-lg border p-4">
            <h3 className="text-sm font-medium text-muted-foreground">Planned</h3>
            <p className="text-2xl font-bold text-blue-600">{plannedTrips}</p>
          </div>
          <div className="bg-card rounded-lg border p-4">
            <h3 className="text-sm font-medium text-muted-foreground">Ongoing</h3>
            <p className="text-2xl font-bold text-orange-600">{ongoingTrips}</p>
          </div>
          <div className="bg-card rounded-lg border p-4">
            <h3 className="text-sm font-medium text-muted-foreground">Completed</h3>
            <p className="text-2xl font-bold text-green-600">{completedTrips}</p>
          </div>
        </div>

        {/* Search + Filter */}
        <SearchFilter
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
        />

        {/* Trip List */}
        <TripList trips={currentTrips} onDeleteTrip={deleteTrip} />

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}

        {/* No Results */}
        {filteredTrips.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No trips found matching your criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
