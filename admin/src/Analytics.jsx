import { useMemo, useState } from 'react';
import './Analytics.css';

const periods = {
  Daily: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    reported: [32, 45, 38, 58, 49, 68, 54],
    resolved: [24, 31, 29, 42, 35, 48, 40],
  },
  Weekly: {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    reported: [145, 178, 156, 210],
    resolved: [110, 139, 121, 165],
  },
  Monthly: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    reported: [420, 385, 510, 465, 590, 640],
    resolved: [350, 310, 420, 390, 475, 520],
  },
};

const categories = [
  { name: 'Theft', count: 284, percent: 28, color: '#7047eb' },
  { name: 'Traffic Accident', count: 218, percent: 22, color: '#f59e0b' },
  { name: 'Harassment', count: 156, percent: 16, color: '#ec4899' },
  { name: 'Cyber Crime', count: 132, percent: 13, color: '#0ea5e9' },
  { name: 'Missing Person', count: 108, percent: 11, color: '#10b981' },
  { name: 'Other', count: 101, percent: 10, color: '#8b849b' },
];

const areas = [
  { name: 'CIDCO', reports: 245, percentage: 88 },
  { name: 'Garkheda', reports: 198, percentage: 71 },
  { name: 'Waluj', reports: 174, percentage: 62 },
  { name: 'Osmanpura', reports: 143, percentage: 51 },
  { name: 'Seven Hills', reports: 112, percentage: 40 },
];

const responseData = [
  { name: 'Under 5 min', value: 42, color: '#10b981' },
  { name: '5–15 min', value: 35, color: '#7047eb' },
  { name: '15–30 min', value: 16, color: '#f59e0b' },
  { name: 'Over 30 min', value: 7, color: '#ef4444' },
];

function TrendChart({ data }) {
  const width = 700;
  const height = 235;
  const max = Math.max(...data.reported, ...data.resolved) * 1.2;
  const x = (index) => 42 + index * (width - 75) / Math.max(data.labels.length - 1, 1);
  const y = (value) => height - 35 - (value / max) * (height - 65);

  const line = (values) =>
    values.map((value, index) => `${index === 0 ? 'M' : 'L'} ${x(index)} ${y(value)}`).join(' ');

  return (
    <div className="analytics-chart-scroll">
      <svg className="analytics-line-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Reported and resolved incident trends">
        {[0, 1, 2, 3].map((step) => {
          const gridY = 25 + step * 55;
          return <line key={step} x1="35" y1={gridY} x2="690" y2={gridY} className="chart-grid" />;
        })}
        <path d={line(data.reported)} className="trend-line reported-line" />
        <path d={line(data.resolved)} className="trend-line resolved-line" />
        {data.reported.map((value, index) => (
          <circle key={`r${index}`} cx={x(index)} cy={y(value)} r="4" className="reported-point">
            <title>{data.labels[index]}: {value} reported</title>
          </circle>
        ))}
        {data.resolved.map((value, index) => (
          <circle key={`d${index}`} cx={x(index)} cy={y(value)} r="4" className="resolved-point">
            <title>{data.labels[index]}: {value} resolved</title>
          </circle>
        ))}
        {data.labels.map((label, index) => (
          <text key={label} x={x(index)} y="226" textAnchor="middle" className="chart-label">{label}</text>
        ))}
      </svg>
    </div>
  );
}

function CategoryChart() {
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="analytics-donut-layout">
      <svg viewBox="0 0 180 180" className="analytics-donut" role="img" aria-label="Incident categories distribution">
        <circle cx="90" cy="90" r={radius} fill="none" stroke="var(--border)" strokeWidth="18" />
        {categories.map((item) => {
          const dash = circumference * item.percent / 100;
          const currentOffset = offset;
          offset += dash;
          return (
            <circle key={item.name} cx="90" cy="90" r={radius} fill="none"
              stroke={item.color} strokeWidth="18"
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-currentOffset}
              transform="rotate(-90 90 90)" />
          );
        })}
        <text x="90" y="85" textAnchor="middle" className="donut-total">999</text>
        <text x="90" y="103" textAnchor="middle" className="donut-caption">Reports</text>
      </svg>
      <div className="analytics-category-legend">
        {categories.map((item) => (
          <div className="analytics-legend-row" key={item.name}>
            <span className="analytics-legend-dot" style={{ background: item.color }} />
            <span>{item.name}</span>
            <strong>{item.percent}%</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AnalyticsDashboard() {
  const [period, setPeriod] = useState('Weekly');
  const [exportMessage, setExportMessage] = useState('');

  const data = useMemo(() => periods[period], [period]);

  const exportReport = () => {
    const rows = [
      ['Category', 'Incidents', 'Percentage'],
      ...categories.map((item) => [item.name, item.count, `${item.percent}%`]),
    ];
    const csv = rows.map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'civicshield-analytics-demo.csv';
    anchor.click();
    URL.revokeObjectURL(url);
    setExportMessage('Demo analytics CSV exported.');
  };

  return (
    <div className="analytics-page">
      <div className="analytics-header">
        <div>
          <div className="eyebrow">PERFORMANCE & INSIGHTS</div>
          <h1>Analytics Dashboard</h1>
          <p>Understand incident trends and response performance across your safety network.</p>
        </div>
        <button className="analytics-export-button" onClick={exportReport}>↓ Export CSV</button>
      </div>

      {exportMessage && <div className="analytics-export-message">{exportMessage}</div>}

      <div className="analytics-period-bar">
        <span>Reporting period</span>
        <div className="analytics-period-options">
          {Object.keys(periods).map((item) => (
            <button key={item} onClick={() => setPeriod(item)}
              className={period === item ? 'selected' : ''}>{item}</button>
          ))}
        </div>
      </div>

      <section className="analytics-stats-grid">
        <article className="analytics-stat-card">
          <span className="analytics-stat-icon purple">▤</span>
          <span className="analytics-stat-label">Total Incidents</span>
          <strong>1,247</strong>
          <small>↑ 12.8% compared to last period</small>
        </article>
        <article className="analytics-stat-card">
          <span className="analytics-stat-icon green">✓</span>
          <span className="analytics-stat-label">Resolved Incidents</span>
          <strong>986</strong>
          <small>79.1% resolution rate</small>
        </article>
        <article className="analytics-stat-card">
          <span className="analytics-stat-icon orange">◷</span>
          <span className="analytics-stat-label">Pending Incidents</span>
          <strong>184</strong>
          <small>Requires further action</small>
        </article>
        <article className="analytics-stat-card">
          <span className="analytics-stat-icon red">!</span>
          <span className="analytics-stat-label">Critical Incidents</span>
          <strong>77</strong>
          <small>Priority monitoring required</small>
        </article>
      </section>

      <section className="analytics-main-grid">
        <article className="analytics-panel analytics-trend-panel">
          <div className="analytics-panel-heading">
            <div><h2>Incident Trends</h2><p>Reported vs resolved incidents</p></div>
            <span className="analytics-period-tag">{period}</span>
          </div>
          <div className="analytics-chart-legend">
            <span><i className="legend-reported" /> Reported</span>
            <span><i className="legend-resolved" /> Resolved</span>
          </div>
          <TrendChart data={data} />
        </article>

        <article className="analytics-panel">
          <div className="analytics-panel-heading">
            <div><h2>Incident Categories</h2><p>Distribution by report type</p></div>
          </div>
          <CategoryChart />
        </article>
      </section>

      <section className="analytics-bottom-grid">
        <article className="analytics-panel">
          <div className="analytics-panel-heading">
            <div><h2>Area-wise Incidents</h2><p>Reports across monitored areas</p></div>
          </div>
          <div className="analytics-area-list">
            {areas.map((area) => (
              <div className="analytics-area-item" key={area.name}>
                <div className="analytics-area-info"><strong>{area.name}</strong><span>{area.reports} reports</span></div>
                <div className="analytics-area-track"><span style={{ width: `${area.percentage}%` }} /></div>
              </div>
            ))}
          </div>
        </article>

        <article className="analytics-panel">
          <div className="analytics-panel-heading">
            <div><h2>Police Response Time</h2><p>Distribution of response duration</p></div>
          </div>
          <div className="analytics-response-list">
            {responseData.map((item) => (
              <div className="analytics-response-item" key={item.name}>
                <div><span>{item.name}</span><strong>{item.value}%</strong></div>
                <div className="analytics-response-track">
                  <span style={{ width: `${item.value}%`, background: item.color }} />
                </div>
              </div>
            ))}
          </div>
          <div className="analytics-response-summary">
            <span>Average response time</span><strong>8.4 min</strong>
          </div>
        </article>
      </section>

      <div className="analytics-demo-notice">
        <strong>Demo analytics:</strong> All displayed figures and charts use sample data.
        Live statistics will be available after backend and database integration.
      </div>
    </div>
  );
}
