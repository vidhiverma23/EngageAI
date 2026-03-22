import { useState, useEffect } from 'react';
import api from '../services/api';
import './LeadsPage.css';

export default function LeadsPage() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingLead, setEditingLead] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', status: 'cold' });

  const fetchLeads = async () => {
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (statusFilter) params.set('status', statusFilter);
      const data = await api.getLeads(params.toString());
      setLeads(data.leads);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchLeads(); }, [search, statusFilter]);

  const openCreate = () => {
    setEditingLead(null);
    setForm({ name: '', email: '', company: '', phone: '', status: 'cold' });
    setShowModal(true);
  };

  const openEdit = (lead) => {
    setEditingLead(lead);
    setForm({ name: lead.name, email: lead.email, company: lead.company, phone: lead.phone, status: lead.status });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingLead) {
        await api.updateLead(editingLead.id, form);
      } else {
        await api.createLead(form);
      }
      setShowModal(false);
      fetchLeads();
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this lead?')) return;
    await api.deleteLead(id);
    fetchLeads();
  };

  if (loading) return <div className="page-loading"><div className="spinner" /></div>;

  return (
    <div className="leads-page animate-fadeIn">
      <div className="page-header">
        <div>
          <h1>Leads</h1>
          <p>Manage your customer relationships</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}>+ Add Lead</button>
      </div>

      {/* Filters */}
      <div className="leads-filters glass-card">
        <input
          type="text"
          className="input-field"
          placeholder="🔍 Search leads..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ maxWidth: 300 }}
        />
        <div className="filter-pills">
          {['', 'hot', 'warm', 'cold'].map(s => (
            <button
              key={s}
              className={`pill ${statusFilter === s ? 'active' : ''}`}
              onClick={() => setStatusFilter(s)}
            >
              {s === '' ? 'All' : s === 'hot' ? '🔥 Hot' : s === 'warm' ? '🌤 Warm' : '❄️ Cold'}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass-card" style={{ overflow: 'hidden' }}>
        {leads.length === 0 ? (
          <div className="empty-state">
            <div className="icon">👥</div>
            <h3>No leads found</h3>
            <p>Add your first lead to get started</p>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Company</th>
                <th>Status</th>
                <th>Tags</th>
                <th>Interactions</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.map(lead => (
                <tr key={lead.id}>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{lead.name}</td>
                  <td>{lead.email}</td>
                  <td>{lead.company || '—'}</td>
                  <td><span className={`badge badge-${lead.status}`}>{lead.status}</span></td>
                  <td>
                    <div className="tags-cell">
                      {(lead.tags || []).slice(0, 2).map(t => (
                        <span key={t} className="tag">{t}</span>
                      ))}
                      {(lead.tags || []).length > 2 && <span className="tag">+{lead.tags.length - 2}</span>}
                    </div>
                  </td>
                  <td>{lead.interactions?.length || 0}</td>
                  <td>
                    <div className="action-btns">
                      <button className="btn btn-secondary btn-sm" onClick={() => openEdit(lead)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(lead.id)}>✕</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingLead ? 'Edit Lead' : 'Add Lead'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label>Name *</label>
                <input className="input-field" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" className="input-field" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Company</label>
                <input className="input-field" value={form.company} onChange={e => setForm({...form, company: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input className="input-field" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select className="input-field" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                  <option value="cold">Cold</option>
                  <option value="warm">Warm</option>
                  <option value="hot">Hot</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingLead ? 'Save Changes' : 'Add Lead'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
