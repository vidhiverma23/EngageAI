import { useState, useEffect } from 'react';
import api from '../services/api';
import './InsightsPage.css';

const priorityColors = {
  high: 'var(--accent-red)',
  medium: 'var(--accent-orange)',
  low: 'var(--accent-green)',
};

const typeIcons = {
  recommendation: '💡',
  alert: '⚠️',
  insight: '📊',
  trend: '📈',
};

export default function InsightsPage() {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getInsights()
      .then(data => setInsights(data.insights))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-loading"><div className="spinner" /></div>;

  return (
    <div className="insights-page animate-fadeIn">
      <div className="page-header">
        <div>
          <h1>AI Insights</h1>
          <p>Smart recommendations powered by engagement analytics</p>
        </div>
        <button className="btn btn-secondary" onClick={() => window.location.reload()}>
          🔄 Refresh
        </button>
      </div>

      <div className="insights-grid">
        {insights.map((insight, i) => (
          <div
            key={insight.id}
            className="insight-card glass-card"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="insight-top">
              <div className="insight-icon-wrapper">
                <span className="insight-big-icon">{insight.icon}</span>
              </div>
              <div className="insight-priority">
                <span
                  className="priority-dot"
                  style={{ background: priorityColors[insight.priority] }}
                />
                {insight.priority}
              </div>
            </div>

            <div className="insight-type-badge">
              {typeIcons[insight.type] || '📌'} {insight.type}
            </div>

            <h3>{insight.title}</h3>
            <p className="insight-desc">{insight.description}</p>

            {/* Show affected leads if present */}
            {insight.affectedLeads && (
              <div className="insight-detail">
                <h4>Affected Leads</h4>
                <div className="affected-list">
                  {insight.affectedLeads.map(l => (
                    <div key={l.id} className="affected-item">
                      <span className="affected-name">{l.name}</span>
                      <span className="affected-email">{l.email}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Show top leads if present */}
            {insight.topLeads && (
              <div className="insight-detail">
                <h4>Top Leads</h4>
                <div className="affected-list">
                  {insight.topLeads.map(l => (
                    <div key={l.id} className="affected-item">
                      <span className="affected-name">{l.name}</span>
                      <span className="affected-email">{l.company} · {l.interactions} interactions</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Show campaign detail if present */}
            {insight.campaign && (
              <div className="insight-detail">
                <h4>Campaign: {insight.campaign.name}</h4>
                <p className="affected-email">Open Rate: {insight.campaign.openRate}%</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
