import { useState, useEffect } from 'react';
import { loadTrips, saveTrips } from './utils/storage';
import Navigation from './components/Navigation';
import TripList from './pages/TripList';
import TripDetail from './pages/TripDetail';
import Settlement from './pages/Settlement';
import Dashboard from './pages/Dashboard';

function App() {
  const [trips, setTrips] = useState(() => loadTrips());
  const [currentPage, setCurrentPage] = useState('trips');
  const [selectedTripId, setSelectedTripId] = useState(null);

  useEffect(() => {
    saveTrips(trips);
  }, [trips]);

  const selectedTrip = trips.find((t) => t.id === selectedTripId);

  const navigate = (page) => {
    setCurrentPage(page);
  };

  const addTrip = (trip) => {
    setTrips((prev) => [...prev, trip]);
  };

  const deleteTrip = (id) => {
    setTrips((prev) => prev.filter((t) => t.id !== id));
    if (selectedTripId === id) {
      setCurrentPage('trips');
      setSelectedTripId(null);
    }
  };

  const selectTrip = (id) => {
    setSelectedTripId(id);
    setCurrentPage('trip-detail');
  };

  const addExpense = (expense) => {
    setTrips((prev) =>
      prev.map((t) =>
        t.id === selectedTripId
          ? { ...t, expenses: [...t.expenses, expense] }
          : t,
      ),
    );
  };

  const deleteExpense = (expenseId) => {
    setTrips((prev) =>
      prev.map((t) =>
        t.id === selectedTripId
          ? { ...t, expenses: t.expenses.filter((e) => e.id !== expenseId) }
          : t,
      ),
    );
  };

  const toggleSettlement = (index) => {
    setTrips((prev) =>
      prev.map((t) => {
        if (t.id !== selectedTripId) return t;
        const settlements = t.settlements || [];
        const newSettlements = settlements.includes(index)
          ? settlements.filter((i) => i !== index)
          : [...settlements, index];
        return { ...t, settlements: newSettlements };
      }),
    );
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'trips':
        return (
          <TripList
            trips={trips}
            onAddTrip={addTrip}
            onDeleteTrip={deleteTrip}
            onSelectTrip={selectTrip}
          />
        );
      case 'trip-detail':
        return selectedTrip ? (
          <TripDetail
            trip={selectedTrip}
            onAddExpense={addExpense}
            onDeleteExpense={deleteExpense}
          />
        ) : null;
      case 'settlement':
        return selectedTrip ? (
          <Settlement
            trip={selectedTrip}
            onToggleSettlement={toggleSettlement}
          />
        ) : null;
      case 'dashboard':
        return selectedTrip ? <Dashboard trip={selectedTrip} /> : null;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-12">
        <Navigation
          currentPage={currentPage}
          onNavigate={navigate}
          tripName={selectedTrip?.name}
        />
        {renderPage()}
      </div>
    </div>
  );
}

export default App;
