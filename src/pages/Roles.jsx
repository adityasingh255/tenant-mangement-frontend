import { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Edit2, Trash2 } from 'lucide-react';
const Roles = () => {
  const [roles, setRoles] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', permissions: '' });
  const [editingId, setEditingId] = useState(null);
  const fetchRoles = async () => {
    try {
      const res = await api.get('/roles');
      setRoles(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    fetchRoles();
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      ...formData,
      permissions: formData.permissions.split(',').map(p => p.trim()).filter(p => p)
    };
    try {
      if (editingId) {
        await api.put(`/roles/${editingId}`, data);
      } else {
        await api.post('/roles', data);
      }
      setShowModal(false);
      setEditingId(null);
      setFormData({ name: '', permissions: '' });
      fetchRoles();
    } catch (err) {
      alert(err.response?.data?.error || 'Operation failed');
    }
  };
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure? Roles assigned to users cannot be deleted.')) {
      try {
        await api.delete(`/roles/${id}`);
        fetchRoles();
      } catch (err) {
        alert(err.response?.data?.error || 'Delete failed');
      }
    }
  };
  const handleEdit = (role) => {
    setEditingId(role._id);
    setFormData({
      name: role.name,
      permissions: role.permissions.join(', ')
    });
    setShowModal(true);
  };
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Role Management</h1>
        <button onClick={() => { setShowModal(true); setEditingId(null); setFormData({name: '', permissions: ''}); }} className="btn btn-primary">
          <Plus size={20} /> Add Role
        </button>
      </div>
      <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {roles.map(role => (
          <div key={role._id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3>{role.name}</h3>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => handleEdit(role)} style={{ color: 'var(--primary-color)', background: 'none' }}><Edit2 size={18} /></button>
                <button onClick={() => handleDelete(role._id)} style={{ color: 'var(--danger-color)', background: 'none' }}><Trash2 size={18} /></button>
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {role.permissions.map((p, i) => (
                <span key={i} style={{ background: '#f1f5f9', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.75rem' }}>{p}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="card" style={{ width: '100%', maxWidth: '500px', margin: '1rem' }}>
            <h2>{editingId ? 'Edit Role' : 'Add New Role'}</h2>
            <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem' }}>
              <div className="form-group">
                <label>Role Name</label>
                <input type="text" className="form-control" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Permissions (comma separated)</label>
                <textarea className="form-control" rows="3" value={formData.permissions} onChange={e => setFormData({...formData, permissions: e.target.value})} placeholder="read, write, delete" required></textarea>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                <button type="button" onClick={() => setShowModal(false)} className="btn" style={{ background: '#f1f5f9' }}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Role</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default Roles;