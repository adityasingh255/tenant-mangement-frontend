import { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Edit2, Trash2, MapPin, Clock } from 'lucide-react';
const Sites = () => {
  const [sites, setSites] = useState([]);
  const [timezones, setTimezones] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', location: '', status: 'active', timezone: '' });
  const [editingId, setEditingId] = useState(null);
  const fetchSites = async () => {
    try {
      const res = await api.get('/sites');
      setSites(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };
  const fetchTimezones = async () => {
    try {
      const res = await api.get('/utils/timezones');
      setTimezones(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    fetchSites();
    fetchTimezones();
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/sites/${editingId}`, formData);
      } else {
        await api.post('/sites', formData);
      }
      setShowModal(false);
      setEditingId(null);
      setFormData({ name: '', location: '', status: 'active', timezone: '' });
      fetchSites();
    } catch (err) {
      alert(err.response?.data?.error || 'Operation failed');
    }
  };
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this site?')) {
      try {
        await api.delete(`/sites/${id}`);
        fetchSites();
      } catch (err) {
        alert(err.response?.data?.error || 'Delete failed');
      }
    }
  };
  const handleEdit = (site) => {
    setEditingId(site._id);
    setFormData({
      name: site.name,
      location: site.location,
      status: site.status,
      timezone: site.timezone || ''
    });
    setShowModal(true);
  };
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Site Management</h1>
        <button onClick={() => { setShowModal(true); setEditingId(null); setFormData({name:'', location:'', status:'active', timezone:''}); }} className="btn btn-primary">
          <Plus size={20} /> Add Site
        </button>
      </div>
      <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
        {sites.map(site => (
          <div key={site._id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3>{site.name}</h3>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => handleEdit(site)} style={{ color: 'var(--primary-color)', background: 'none' }}><Edit2 size={18} /></button>
                <button onClick={() => handleDelete(site._id)} style={{ color: 'var(--danger-color)', background: 'none' }}><Trash2 size={18} /></button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={16} /> {site.location}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={16} /> {site.timezone || 'Not set'}
              </div>
              <div style={{ marginTop: '0.5rem' }}>
                <span style={{ 
                  padding: '0.25rem 0.625rem', 
                  borderRadius: '1rem', 
                  fontSize: '0.75rem', 
                  fontWeight: 600,
                  backgroundColor: site.status === 'active' ? '#ecfdf5' : '#fef2f2',
                  color: site.status === 'active' ? '#059669' : '#dc2626'
                }}>
                  {site.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="card" style={{ width: '100%', maxWidth: '500px', margin: '1rem' }}>
            <h2>{editingId ? 'Edit Site' : 'Add New Site'}</h2>
            <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem' }}>
              <div className="form-group">
                <label>Site Name</label>
                <input type="text" className="form-control" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input type="text" className="form-control" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Time Zone (API Populated)</label>
                <select className="form-control" value={formData.timezone} onChange={e => setFormData({...formData, timezone: e.target.value})}>
                  <option value="">Select Time Zone</option>
                  {timezones.map((tz, i) => <option key={i} value={tz}>{tz}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select className="form-control" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                <button type="button" onClick={() => setShowModal(false)} className="btn" style={{ background: '#f1f5f9' }}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Site</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default Sites;