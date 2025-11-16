import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css'; // make sure this file exists

const DietPlan = () => {
  const [form, setForm] = useState({ calories: '', protein: '', workoutPlan: '' });
  const [plans, setPlans] = useState([]);
  const [msg, setMsg] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/dietplans/add', form);
      setMsg(res.data.message);
      setForm({ calories: '', protein: '', workoutPlan: '' });
      fetchPlans();
    } catch (err) {
      setMsg(err.response?.data?.message || 'Submission failed');
    }
  };

  const fetchPlans = async () => {
    try {
      const res = await axios.get('http://localhost:5000/dietplans/all');
      setPlans(res.data);
    } catch (err) {
      console.error('Fetch Error:', err);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  return (
    <div className="diet-container">
      <h2>Diet Plans</h2>

      {msg && <p className={`message ${msg.includes('failed') ? 'error' : 'success'}`}>{msg}</p>}

      <form onSubmit={handleSubmit} className="diet-form">
        <div className="form-group">
          <label>Calories:</label>
          <input type="text" name="calories" value={form.calories} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Protein:</label>
          <input type="text" name="protein" value={form.protein} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Workout Plan:</label>
          <input type="text" name="workoutPlan" value={form.workoutPlan} onChange={handleChange} required />
        </div>

        <button type="submit">Submit</button>
      </form>

      <h3>Existing Diet Plans</h3>
      <table>
        <thead>
          <tr>
            <th>Calories</th>
            <th>Protein</th>
            <th>Workout Plan</th>
          </tr>
        </thead>
        <tbody>
          {plans.length === 0 ? (
            <tr>
              <td colSpan="3" style={{ textAlign: 'center' }}>No Diet Plans Found</td>
            </tr>
          ) : (
            plans.map((plan) => (
              <tr key={plan.id}>
                <td>{plan.calories}</td>
                <td>{plan.protein}</td>
                <td>{plan.workoutPlan}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DietPlan;
