import { useState, useEffect } from 'react';
import api from '../services/api';
import StatCard from '../components/StatCard';
import { BarChart, LineChart, DonutChart } from '../components/MiniChart';
import './AnalyticsPage.css';

export default function AnalyticsPage() {
  const [overview, setOverview] = useState(null);
  const [campaignMetrics, setCampaignMetrics] = useState([]);
  const [timeline, setTimeline] = useState(null);
  const [funnel, setFunnel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.getOverview(),
      api.getCampaignMetrics(),
      api.getTimeline(),
      api.getLeadFunnel(),
    ]).then(([ov, cm, tl, fn]) => {
      setOverview(ov.overview);
      setCampaignMetrics(cm.campaignMetrics);
      setTimeline(tl.timeline);
      setFunnel(fn.funnel);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-loading"><div className="spinner" /></div>;

  const o = overview;

  return (
    <div className="analytics-page animate-fadeIn">
      <div className="page-header">
        <div>
          <h1>Analytics</h1>
          <p>Track campaign performance and engagement metrics</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="stats-grid">
        <StatCard icon="📬" label="Open Rate" value={`${o.metrics.openRate}%`} trend={5.2} gradient="gradient-blue" />
        <StatCard icon="🖱" label="Click Rate" value={`${o.metrics.clickRate}%`} trend={3.1} gradient="gradient-green" />
        <StatCard icon="🎯" label="Conversion Rate" value={`${o.metrics.conversionRate}%`} trend={-1.5} gradient="gradient-orange" />
        <StatCard icon="📤" label="Total Emails Sent" value={o.metrics.totalSent} trend={12} gradient="gradient-pink" />
      </div>

      {/* Charts */}
      <div className="analytics-grid">
        {/* Engagement Timeline */}
        <div className="chart-card glass-card">
          <h3>📈 Engagement Timeline</h3>
          <p className="chart-subtitle">Opens, clicks, and conversions over 7 days</p>
          {timeline && (
            <LineChart
              datasets={[
                { label: 'Opens', data: timeline.map(d => d.opens) },
                { label: 'Clicks', data: timeline.map(d => d.clicks) },
                { label: 'Conversions', data: timeline.map(d => d.conversions) },
              ]}
              labels={timeline.map(d => d.date.slice(5))}
              height={240}
            />
          )}
        </div>

        {/* Lead Funnel */}
        <div className="chart-card glass-card">
          <h3>🔄 Lead Conversion Funnel</h3>
          <p className="chart-subtitle">From lead to conversion</p>
          {funnel && (
            <div className="funnel-bars">
              {funnel.map((f, i) => (
                <div key={f.stage} className="funnel-step" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="funnel-label">
                    <span>{f.stage}</span>
                    <span className="funnel-count">{f.count}</span>
                  </div>
                  <div className="funnel-bar-bg">
                    <div
                      className="funnel-bar-fill"
                      style={{
                        width: `${(f.count / funnel[0].count) * 100}%`,
                        background: ['#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444'][i],
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Campaign Comparison */}
      <div className="chart-card glass-card">
        <h3>📊 Campaign Performance Comparison</h3>
        <p className="chart-subtitle">Sent campaigns ranked by open rate</p>
        {campaignMetrics.length > 0 && (
          <BarChart
            data={campaignMetrics.map(c => parseFloat(c.openRate))}
            labels={campaignMetrics.map(c => c.name)}
            height={240}
          />
        )}
      </div>

      {/* Per-Campaign Detail Table */}
      <div className="glass-card" style={{ padding: 24 }}>
        <h3 style={{ marginBottom: 16 }}>📋 Detailed Campaign Metrics</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Campaign</th>
              <th>Sent</th>
              <th>Opened</th>
              <th>Open Rate</th>
              <th>Clicked</th>
              <th>Click Rate</th>
              <th>Converted</th>
              <th>Conv. Rate</th>
            </tr>
          </thead>
          <tbody>
            {campaignMetrics.map(c => (
              <tr key={c.id}>
                <td style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{c.name}</td>
                <td>{c.metrics.sent}</td>
                <td>{c.metrics.opened}</td>
                <td><span className="rate-pill">{c.openRate}%</span></td>
                <td>{c.metrics.clicked}</td>
                <td><span className="rate-pill">{c.clickRate}%</span></td>
                <td>{c.metrics.converted}</td>
                <td><span className="rate-pill">{c.conversionRate}%</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
