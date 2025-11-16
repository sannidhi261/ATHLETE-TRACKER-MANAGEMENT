import React from 'react';
import '../App.css';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  const modules = [
    { title: 'Athletes', description: 'Manage Athletes', color: '#ff6a6a', icon: '🏃', path: '/athletes' },
    { title: 'Coaches', description: 'Manage Coaches', color: '#6a5acd', icon: '🧑‍🏫', path: '/coaches' },
    { title: 'Matches', description: 'Schedule Matches', color: '#20b2aa', icon: '🏟️', path: '/matches' },
    { title: 'Diet Plans', description: 'Manage Diets', color: '#ffa500', icon: '🥗', path: '/dietplans' },
  ];

  const stats = [
    { title: 'Active Athletes', value: 87 },
    { title: 'Certified Coaches', value: 14 },
    { title: 'Diet Plans Assigned', value: 32 },
    { title: 'Ongoing Training Programs', value: 7 },
    { title: 'Top Performers This Month', value: 10 },
];


  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>🏋️ Athlete Tracker Dashboard</h1>
        <p>Welcome! Monitor athletes, coaches, matches, and diet plans all in one place.</p>
      </header>

      <section className="quick-stats">
        {stats.map((stat, index) => (
          <div className="stat-card" key={index}>
            <h2>{stat.value}</h2>
            <p>{stat.title}</p>
          </div>
        ))}
      </section>

      <section className="dashboard-grid">
        {modules.map((mod, index) => (
          <div
            className="module-card"
            key={index}
            style={{ background: `linear-gradient(135deg, ${mod.color}, #333)` }}
            onClick={() => navigate(mod.path)}
          >
            <div className="icon">{mod.icon}</div>
            <h3>{mod.title}</h3>
            <p>{mod.description}</p>
          </div>
        ))}
      </section>

      <section className="dashboard-description">
        <p>
          This dashboard allows you to efficiently manage all aspects of your athlete tracking system.
          Access athlete profiles, coach details, upcoming matches, diet plans, and detailed reports,
          all from one central location. Stay organized and make data-driven decisions to improve
          athlete performance and overall team efficiency.
        </p>
      </section>
    </div>
  );
};

export default Dashboard;
