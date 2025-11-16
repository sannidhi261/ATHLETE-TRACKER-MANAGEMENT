// frontend/src/components/Athletes.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css'; // optional CSS file for styling

const Athletes = () => {
  const [form, setForm] = useState({ name:'', age:'', sport:'', achievements:'', monthly_test:'' });
  const [athletes, setAthletes] = useState([]);
  const [msg, setMsg] = useState('');

  // Fetch all athletes
  const fetchAthletes = async () => {
    try {
      const res = await axios.get('http://localhost:5000/athletes/all');
      setAthletes(res.data);
    } catch(err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAthletes();
  }, []);

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/athletes/add', form);
      setMsg(res.data.message);
      setForm({ name:'', age:'', sport:'', achievements:'', monthly_test:'' });
      fetchAthletes(); // Refresh the table
    } catch(err) {
      console.error(err);
      setMsg(err.response?.data?.message || 'Submission failed');
    }
  };

  return (
    <div className="athletes-container">
      <h2>Athletes Module</h2>
      {msg && <p className="message">{msg}</p>}

      <form onSubmit={handleSubmit} className="athlete-form">
        <label>Name:</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} required />

        <label>Age:</label>
        <input type="number" name="age" value={form.age} onChange={handleChange} required />

        <label>Sport:</label>
        <input type="text" name="sport" value={form.sport} onChange={handleChange} required />

        <label>Achievements:</label>
        <input type="text" name="achievements" value={form.achievements} onChange={handleChange} required />

        <label>Monthly Test Result:</label>
        <input type="text" name="monthly_test" value={form.monthly_test} onChange={handleChange} required />

        <button type="submit">Submit</button>
      </form>

      <h3>All Athletes</h3>
      <table className="athletes-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Sport</th>
            <th>Achievements</th>
            <th>Monthly Test</th>
          </tr>
        </thead>
        <tbody>
          {athletes.map((athlete) => (
            <tr key={athlete.id}>
              <td>{athlete.name}</td>
              <td>{athlete.age}</td>
              <td>{athlete.sport}</td>
              <td>{athlete.achievements}</td>
              <td>{athlete.monthly_test}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Athletes;
