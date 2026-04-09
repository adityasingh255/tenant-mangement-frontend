import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, ShieldCheck, MapPin, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <ShieldCheck size={32} />
          <span>TenantAdmin</span>
        </div>
        <nav className="nav-links">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>
          <NavLink to="/users" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Users size={20} />
            Users
          </NavLink>
          <NavLink to="/roles" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <ShieldCheck size={20} />
            Roles
          </NavLink>
          <NavLink to="/sites" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <MapPin size={20} />
            Sites
          </NavLink>
        </nav>
        <button onClick={handleLogout} className="nav-link" style={{ marginTop: 'auto', border: 'none', background: 'none', width: '100%', cursor: 'pointer' }}>
          <LogOut size={20} />
          Logout
        </button>
      </aside>
      <main className="main-content">
        <header className="top-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontWeight: 500 }}>{user?.name}</span>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#6366f1', color: 'white', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '0.875rem' }}>
               {user?.name?.charAt(0)}
            </div>
          </div>
        </header>
        <div className="page-container">
          {children}
        </div>
      </main>
    </div>
  );
};
export default Layout;