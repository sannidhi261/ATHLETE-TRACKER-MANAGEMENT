import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Signup from './components/Signup';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Athletes from './components/Athletes';
import Coaches from './components/Coaches';
import Matches from './components/Matches';
import DietPlan from './components/DietPlan';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/athletes" element={<Athletes />} />
        <Route path="/coaches" element={<Coaches />} />
        <Route path="/matches" element={<Matches />} />
        <Route path="/dietplans" element={<DietPlan />} />
      </Routes>
    </Router>
  );
}

export default App;
