// frontend/src/components/Matches.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

const Matches = () => {
  const [form, setForm] = useState({ matchPlayed: '', performance: '', injuryHappened: '' });
  const [msg, setMsg] = useState('');
  const [matches, setMatches] = useState([]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      const res = await axios.post('http://localhost:5000/matches/add', form);
      setMsg(res.data.message);
      setForm({ matchPlayed: '', performance: '', injuryHappened: '' });
      fetchMatches(); // refresh the table
    } catch (err) {
      console.error(err);
      setMsg(err.response?.data?.message || 'Submission failed');
    }
  };

  const fetchMatches = async () => {
    try {
      const res = await axios.get('http://localhost:5000/matches');
      setMatches(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  return (
    <div className="module-container">
      <h2>Matches Module</h2>
      {msg && <p className={`message ${msg.includes('failed') ? 'error' : 'success'}`}>{msg}</p>}
      
      <form className="module-form" onSubmit={handleSubmit}>
        <label>Match Played:</label>
        <input type="text" name="matchPlayed" value={form.matchPlayed} onChange={handleChange} required />
        
        <label>Performance:</label>
        <input type="text" name="performance" value={form.performance} onChange={handleChange} required />
        
        <label>Injury Happened:</label>
        <input type="text" name="injuryHappened" value={form.injuryHappened} onChange={handleChange} required />
        
        <button type="submit">Submit</button>
      </form>

      <h3>All Matches</h3>
      <table className="module-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Match Played</th>
            <th>Performance</th>
            <th>Injury Happened</th>
          </tr>
        </thead>
        <tbody>
          {matches.map((m) => (
            <tr key={m.id}>
              <td>{m.id}</td>
              <td>{m.matchPlayed}</td>
              <td>{m.performance}</td>
              <td>{m.injuryHappened}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Matches;
