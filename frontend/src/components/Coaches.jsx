import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

const Coaches = () => {
  const [form, setForm] = useState({ name: '', experience: '', expertise: '' });
  const [msg, setMsg] = useState('');
  const [coaches, setCoaches] = useState([]);

  const fetchCoaches = async () => {
    try {
      const res = await axios.get('http://localhost:5000/coaches/all');
      setCoaches(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchCoaches(); }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setMsg('');
    try {
      const res = await axios.post('http://localhost:5000/coaches/add', form);
      setMsg(res.data.message);
      setForm({ name: '', experience: '', expertise: '' });
      fetchCoaches();
    } catch (err) {
      console.error('Submission Error:', err.response || err);
      setMsg(err.response?.data?.message || 'Submission failed');
    }
  };

  return (
    <div className="module-container">
      <h2>Coaches Module</h2>
      {msg && <p className={`message ${msg.includes('failed') ? 'error' : 'success'}`}>{msg}</p>}
      <form onSubmit={handleSubmit} className="module-form">
        <label>Name:</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} required />
        <label>Years of Experience:</label>
        <input type="text" name="experience" value={form.experience} onChange={handleChange} required />
        <label>Area of Expertise:</label>
        <input type="text" name="expertise" value={form.expertise} onChange={handleChange} required />
        <button type="submit">Add Coach</button>
      </form>

      <table className="module-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Experience</th>
            <th>Expertise</th>
          </tr>
        </thead>
        <tbody>
          {coaches.map((c, index) => (
            <tr key={index}>
              <td>{c.name}</td>
              <td>{c.experience}</td>
              <td>{c.expertise}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Coaches;
