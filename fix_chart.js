const fs = require('fs');
let content = fs.readFileSync('client/src/components/MiniChart.jsx', 'utf8');

const target = `export function BarChart({ data, labels, colors, height = 200 }) {
  if (!data || data.length === 0) return null;
  const maxVal = Math.max(...data, 1);
  const barWidth = 100 / data.length;

  return (
    <div className="mini-chart" style={{ height }}>
      <svg viewBox={\`0 0 \${data.length * 60} \${height}\`} preserveAspectRatio="none" className="chart-svg">
        {data.map((val, i) => {
          const barH = (val / maxVal) * (height - 40);
          return (
            <g key={i}>
              <rect
                x={i * 60 + 10}
                y={height - barH - 20}
                width={40}
                height={barH}
                rx={4}
                fill={colors?.[i] || 'url(#barGrad)'}
                opacity={0.85}
                className="chart-bar"
              />
              <text
                x={i * 60 + 30}
                y={height - barH - 26}
                textAnchor="middle"
                fill="var(--text-secondary)"
                fontSize="11"
                fontWeight="600"
              >
                {val}
              </text>
              <text
                x={i * 60 + 30}
                y={height - 4}
                textAnchor="middle"
                fill="var(--text-muted)"
                fontSize="10"
              >
                {labels?.[i] || ''}
              </text>
            </g>
          );
        })}
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}`;

const replacement = `export function BarChart({ data, labels, colors, height = 200 }) {
  if (!data || data.length === 0) return null;
  const maxVal = Math.max(...data, 1);
  const svgHeight = height - 20;

  return (
    <div className="mini-chart" style={{ height, display: 'flex', flexDirection: 'column' }}>
      <svg viewBox={\`0 0 \${data.length * 60} \${svgHeight}\`} preserveAspectRatio="none" className="chart-svg" style={{ width: '100%', height: svgHeight, flexShrink: 0 }}>
        {data.map((val, i) => {
          const barH = (val / maxVal) * (svgHeight - 30);
          return (
            <g key={i}>
              <rect
                x={i * 60 + 10}
                y={svgHeight - barH}
                width={40}
                height={barH}
                rx={4}
                fill={colors?.[i] || 'url(#barGrad)'}
                opacity={0.85}
                className="chart-bar"
              />
              <text
                x={i * 60 + 30}
                y={svgHeight - barH - 6}
                textAnchor="middle"
                fill="var(--text-secondary)"
                fontSize="12"
                fontWeight="600"
              >
                {val}
              </text>
            </g>
          );
        })}
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
      {labels && (
        <div style={{ display: 'flex', width: '100%', marginTop: '6px' }}>
          {labels.map((L, i) => (
            <div key={i} title={L} style={{ flex: 1, textAlign: 'center', fontSize: '11px', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', padding: '0 4px' }}>
              {L}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}`;

if (content.includes("textAnchor=\"middle\"\n                fill=\"var(--text-muted)\"")) {
  console.log("Replacing MiniChart...");
  content = content.replace(target, replacement);
  fs.writeFileSync('client/src/components/MiniChart.jsx', content);
} else {
  console.log("MiniChart target not found or already replaced.");
}

let analytics = fs.readFileSync('client/src/pages/AnalyticsPage.jsx', 'utf8');
if (analytics.includes('slice(0, 15)')) {
  console.log("Replacing Analytics...");
  analytics = analytics.replace('labels={campaignMetrics.map(c => c.name.slice(0, 15))}', 'labels={campaignMetrics.map(c => c.name)}');
  fs.writeFileSync('client/src/pages/AnalyticsPage.jsx', analytics);
}
