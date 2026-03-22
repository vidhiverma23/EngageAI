import { useState, useEffect } from 'react';
import api from '../services/api';
import './CampaignsPage.css';

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', subject: '', body: '', scheduledAt: '' });
  const [sending, setSending] = useState(null);

  const fetchCampaigns = async () => {
    try {
      const data = await api.getCampaigns();
      setCampaigns(data.campaigns);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchCampaigns(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.createCampaign(form);
      setShowModal(false);
      setForm({ name: '', subject: '', body: '', scheduledAt: '' });
      fetchCampaigns();
    } catch (err) { console.error(err); }
  };

  const handleSend = async (id) => {
    setSending(id);
    try {
      await api.sendCampaign(id);
      fetchCampaigns();
    } catch (err) { console.error(err); }
    finally { setSending(null); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this campaign?')) return;
    await api.deleteCampaign(id);
    fetchCampaigns();
  };

  if (loading) return <div className="page-loading"><div className="spinner" /></div>;

  return (
    <div className="campaigns-page animate-fadeIn">
      <div className="page-header">
        <div>
          <h1>Campaigns</h1>
          <p>Create and manage email campaigns</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ New Campaign</button>
      </div>

      <div className="campaigns-grid">
        {campaigns.length === 0 ? (
          <div className="glass-card">
            <div className="empty-state">
              <div className="icon">📧</div>
              <h3>No campaigns yet</h3>
              <p>Create your first campaign to start engaging</p>
            </div>
          </div>
        ) : campaigns.map(c => (
          <div key={c.id} className="campaign-card glass-card">
            <div className="campaign-header">
              <div>
                <h3>{c.name}</h3>
                <p className="campaign-subject">{c.subject}</p>
              </div>
              <span className={`badge badge-${c.status}`}>{c.status}</span>
            </div>

            {c.status === 'sent' && (
              <div className="campaign-metrics">
                <div className="metric">
                  <span className="metric-value">{c.metrics.sent}</span>
                  <span className="metric-label">Sent</span>
                </div>
                <div className="metric">
                  <span className="metric-value">{c.metrics.opened}</span>
                  <span className="metric-label">Opened</span>
                </div>
                <div className="metric">
                  <span className="metric-value">{c.metrics.clicked}</span>
                  <span className="metric-label">Clicked</span>
                </div>
                <div className="metric">
                  <span className="metric-value">{c.metrics.converted}</span>
                  <span className="metric-label">Converted</span>
                </div>
              </div>
            )}

            {c.scheduledAt && c.status === 'scheduled' && (
              <p className="campaign-schedule">📅 Scheduled: {new Date(c.scheduledAt).toLocaleDateString()}</p>
            )}

            <div className="campaign-actions">
              {(c.status === 'draft' || c.status === 'scheduled') && (
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleSend(c.id)}
                  disabled={sending === c.id}
                >
                  {sending === c.id ? '⏳ Sending...' : '🚀 Send Now'}
                </button>
              )}
              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>New Campaign</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleCreate} className="modal-form">
              <div className="form-group">
                <label>Campaign Name *</label>
                <input className="input-field" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="e.g. Product Launch 2024" required />
              </div>
              <div className="form-group">
                <label>Email Subject *</label>
                <input className="input-field" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} placeholder="e.g. 🚀 Check out our new features!" required />
              </div>
              <div className="form-group">
                <label>Email Body *</label>
                <textarea className="input-field" rows={5} value={form.body} onChange={e => setForm({...form, body: e.target.value})} placeholder="Write your email content here..." required />
              </div>
              <div className="form-group">
                <label>Schedule (optional)</label>
                <input type="datetime-local" className="input-field" value={form.scheduledAt} onChange={e => setForm({...form, scheduledAt: e.target.value})} />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create Campaign</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
