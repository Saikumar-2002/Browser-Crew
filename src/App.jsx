import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Breadcrumb from './components/Breadcrumb';
import HomePage from './pages/HomePage';
import BrowseCrewPage from './pages/BrowseCrewPage';
import ProfilePage from './pages/ProfilePage';
import DashboardPage from './pages/DashboardPage';

function App() {
  const [bookings, setBookings] = useState([]);

  const addBooking = (newBooking) => {
    setBookings(prev => [...prev, { ...newBooking, id: Date.now() }]);
  };

  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Breadcrumb />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/browse" element={<BrowseCrewPage />} />
            <Route path="/profile/:id" element={<ProfilePage onBook={addBooking} />} />
            <Route path="/dashboard" element={<DashboardPage bookings={bookings} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
