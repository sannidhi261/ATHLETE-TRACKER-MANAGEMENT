import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-card">
        <h1>Athlete Tracker Management</h1>
        <p>
          Welcome to Athlete Tracker Management System! Track athletes, monitor progress, manage coaches,
          matches, and diet plans efficiently with this platform.
        </p>

        <div className="home-buttons">
          <button onClick={() => navigate('/login')} className="btn-login">Login</button>
          <button onClick={() => navigate('/signup')} className="btn-signup">Sign Up</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
