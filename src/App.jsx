import React from 'react';
import { BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import { TripProvider } from './contexts/TripContext';
import Add from './pages/Add';
import Dashboard from './pages/Dashboard';
import Edit from './pages/Edit';
import Navbar from './components/Navbar';
import './index.css';

function App() {
  return (
    <TripProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/add" element={<Add/>} />
          <Route path="/edit/:id" element={<Edit/>} />
          <Route path="/" element={<Dashboard/>} />
        </Routes>
      </Router>
    </TripProvider>
  );
}

export default App;