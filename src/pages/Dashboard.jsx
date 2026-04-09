import { useState, useEffect } from 'react';
import api from '../services/api';
import { Users, ShieldCheck, MapPin, UserCheck } from 'lucide-react';
const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    totalRoles: 0,
    totalSites: 0
  });
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/dashboard/stats');
        setStats(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);
  const statItems = [
    { title: 'Total Users', value: stats.totalUsers, icon: <Users />, color: '#6366f1', bg: '#eef2ff' },
    { title: 'Active Users', value: stats.activeUsers, icon: <UserCheck />, color: '#10b981', bg: '#ecfdf5' },
    { title: 'Total Roles', value: stats.totalRoles, icon: <ShieldCheck />, color: '#f59e0b', bg: '#fffbeb' },
    { title: 'Total Sites', value: stats.totalSites, icon: <MapPin />, color: '#ef4444', bg: '#fef2f2' },
  ];
  if (loading) return <div>Loading dashboard...</div>;
  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Dashboard Overview</h1>
      <div className="stats-grid">
        {statItems.map((item, idx) => (
          <div key={idx} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: item.bg, color: item.color }}>
              {item.icon}
            </div>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 500 }}>{item.title}</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>{item.value}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="card">
        <h3>System Status</h3>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>All systems are operational. You have full access to manage users, roles, and sites.</p>
      </div>
    </div>
  );
};
export default Dashboard;