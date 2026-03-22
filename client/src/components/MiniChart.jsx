import './MiniChart.css';

// Lightweight SVG bar chart component — no dependencies
export function BarChart({ data, labels, colors, height = 200 }) {
  if (!data || data.length === 0) return null;
  const maxVal = Math.max(...data, 1);
  const svgHeight = height - 20;

  return (
    <div className="mini-chart" style={{ height, display: 'flex', flexDirection: 'column' }}>
      <svg viewBox={`0 0 ${data.length * 60} ${svgHeight}`} preserveAspectRatio="none" className="chart-svg" style={{ width: '100%', height: svgHeight, flexShrink: 0 }}>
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
}

export function LineChart({ datasets, labels, height = 200 }) {
  if (!datasets || datasets.length === 0) return null;
  const allVals = datasets.flatMap(d => d.data);
  const maxVal = Math.max(...allVals, 1);
  const width = labels.length * 80;
  const padding = 30;

  const getPath = (data) => {
    return data.map((val, i) => {
      const x = padding + (i / (data.length - 1)) * (width - padding * 2);
      const y = height - padding - (val / maxVal) * (height - padding * 2);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899'];

  return (
    <div className="mini-chart" style={{ height }}>
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="chart-svg">
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((f, i) => (
          <line
            key={i}
            x1={padding}
            y1={height - padding - f * (height - padding * 2)}
            x2={width - padding}
            y2={height - padding - f * (height - padding * 2)}
            stroke="var(--border-color)"
            strokeWidth="1"
          />
        ))}
        {/* Lines */}
        {datasets.map((ds, di) => (
          <path
            key={di}
            d={getPath(ds.data)}
            fill="none"
            stroke={colors[di]}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="chart-line"
          />
        ))}
        {/* Dots */}
        {datasets.map((ds, di) =>
          ds.data.map((val, i) => {
            const x = padding + (i / (ds.data.length - 1)) * (width - padding * 2);
            const y = height - padding - (val / maxVal) * (height - padding * 2);
            return (
              <circle
                key={`${di}-${i}`}
                cx={x}
                cy={y}
                r="4"
                fill={colors[di]}
                className="chart-dot"
              />
            );
          })
        )}
        {/* Labels */}
        {labels.map((label, i) => (
          <text
            key={i}
            x={padding + (i / (labels.length - 1)) * (width - padding * 2)}
            y={height - 6}
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="10"
          >
            {label}
          </text>
        ))}
      </svg>
      {datasets.length > 1 && (
        <div className="chart-legend">
          {datasets.map((ds, i) => (
            <div key={i} className="legend-item">
              <span className="legend-dot" style={{ background: colors[i] }} />
              {ds.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Donut chart
export function DonutChart({ data, labels, colors: customColors, size = 160 }) {
  if (!data || data.length === 0) return null;
  const total = data.reduce((s, v) => s + v, 0);
  const defaultColors = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];
  const colors = customColors || defaultColors;
  const radius = 60;
  const cx = size / 2;
  const cy = size / 2;
  let startAngle = -90;

  return (
    <div className="donut-chart">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {data.map((val, i) => {
          const angle = (val / total) * 360;
          const endAngle = startAngle + angle;
          const x1 = cx + radius * Math.cos((startAngle * Math.PI) / 180);
          const y1 = cy + radius * Math.sin((startAngle * Math.PI) / 180);
          const x2 = cx + radius * Math.cos((endAngle * Math.PI) / 180);
          const y2 = cy + radius * Math.sin((endAngle * Math.PI) / 180);
          const largeArc = angle > 180 ? 1 : 0;
          const path = `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
          startAngle = endAngle;
          return <path key={i} d={path} fill={colors[i]} opacity={0.85} className="donut-slice" />;
        })}
        <circle cx={cx} cy={cy} r={radius * 0.6} fill="var(--bg-secondary)" />
        <text x={cx} y={cy - 4} textAnchor="middle" fill="var(--text-primary)" fontSize="20" fontWeight="800">
          {total}
        </text>
        <text x={cx} y={cy + 14} textAnchor="middle" fill="var(--text-muted)" fontSize="10">
          Total
        </text>
      </svg>
      <div className="donut-legend">
        {labels.map((label, i) => (
          <div key={i} className="legend-item">
            <span className="legend-dot" style={{ background: colors[i] }} />
            <span>{label}: {data[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
