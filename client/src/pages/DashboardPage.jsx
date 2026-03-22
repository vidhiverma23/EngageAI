import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import StatCard from '../components/StatCard';
import { LineChart, DonutChart } from '../components/MiniChart';
import api from '../services/api';
import './DashboardPage.css';

export default function DashboardPage() {
  const { user } = useAuth();
  const [overview, setOverview] = useState(null);
  const [timeline, setTimeline] = useState(null);
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.getOverview(),
      api.getTimeline(),
      api.getCampaigns(),
    ]).then(([ov, tl, cp]) => {
      setOverview(ov.overview);
      setTimeline(tl.timeline);
      setCampaigns(cp.campaigns);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-loading"><div className="spinner" /></div>;

  const o = overview;
  const recentCampaigns = campaigns.filter(c => c.status === 'sent').slice(0, 5);

  return (
    <div className="dashboard-page animate-fadeIn">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back, {user?.name} 👋</p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        <StatCard icon="👥" label="Total Leads" value={o.totalLeads} trend={12} gradient="gradient-blue" />
        <StatCard icon="📧" label="Campaigns Sent" value={o.sentCampaigns} trend={8} gradient="gradient-green" />
        <StatCard icon="📬" label="Open Rate" value={`${o.metrics.openRate}%`} trend={5} gradient="gradient-orange" />
        <StatCard icon="🎯" label="Conversion Rate" value={`${o.metrics.conversionRate}%`} trend={-2} gradient="gradient-pink" />
      </div>

      {/* Charts Row */}
      <div className="dashboard-charts">
        <div className="chart-card glass-card">
          <h3>Engagement Over Time</h3>
          <p className="chart-subtitle">Last 7 days</p>
          {timeline && (
            <LineChart
              datasets={[
                { label: 'Opens', data: timeline.map(d => d.opens) },
                { label: 'Clicks', data: timeline.map(d => d.clicks) },
                { label: 'Conversions', data: timeline.map(d => d.conversions) },
              ]}
              labels={timeline.map(d => d.date.slice(5))}
              height={220}
            />
          )}
        </div>

        <div className="chart-card glass-card">
          <h3>Lead Distribution</h3>
          <p className="chart-subtitle">By status</p>
          <div className="donut-wrapper">
            <DonutChart
              data={[o.leadsByStatus.hot, o.leadsByStatus.warm, o.leadsByStatus.cold]}
              labels={['Hot', 'Warm', 'Cold']}
              colors={['#ef4444', '#f59e0b', '#3b82f6']}
            />
          </div>
        </div>
      </div>

      {/* Recent Campaigns */}
      <div className="glass-card recent-section">
        <h3>Recent Campaigns</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Campaign</th>
              <th>Sent</th>
              <th>Opened</th>
              <th>Clicked</th>
              <th>Converted</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recentCampaigns.map(c => (
              <tr key={c.id}>
                <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{c.name}</td>
                <td>{c.metrics.sent}</td>
                <td>{c.metrics.opened}</td>
                <td>{c.metrics.clicked}</td>
                <td>{c.metrics.converted}</td>
                <td><span className={`badge badge-${c.status}`}>{c.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
