import { useMemo, useState } from 'react';
import './AuditLogs.css';

const initialLogs = [
  { id: 'LOG-1001', action: 'Police Officer Approved', category: 'Police Verification', actor: 'Admin User', role: 'Admin', target: 'OFF-2041 · Rahul Patil', time: '10:42 AM', date: '2026-12-23', severity: 'Success', details: 'Police officer registration was reviewed and approved by an administrator.' },
  { id: 'LOG-1002', action: 'Incident Assigned', category: 'Incident Management', actor: 'Admin User', role: 'Admin', target: 'CS-2026-018 · Road Accident', time: '10:18 AM', date: '2026-12-23', severity: 'Info', details: 'Incident was manually assigned to an available verified police officer.' },
  { id: 'LOG-1003', action: 'Failed Login Attempt', category: 'Authentication', actor: 'Unknown User', role: 'Unknown', target: 'Admin Portal', time: '09:55 AM', date: '2026-12-23', severity: 'Warning', details: 'A demo failed authentication event was recorded for monitoring.' },
  { id: 'LOG-1004', action: 'Citizen Account Suspended', category: 'Citizen Management', actor: 'Admin User', role: 'Admin', target: 'CIV-1022 · Demo Citizen', time: '09:30 AM', date: '2026-12-23', severity: 'Warning', details: 'Citizen account was temporarily suspended following an administrative review.' },
  { id: 'LOG-1005', action: 'Police Station Updated', category: 'Station Management', actor: 'Admin User', role: 'Admin', target: 'STN-008 · Central Station', time: 'Yesterday', date: '2026-12-22', severity: 'Success', details: 'Police station information was updated in the demo dashboard.' },
  { id: 'LOG-1006', action: 'Incident Status Changed', category: 'Incident Management', actor: 'Officer Rahul', role: 'Police', target: 'CS-2026-014 · Theft', time: 'Yesterday', date: '2026-12-22', severity: 'Info', details: 'Incident status was changed from Assigned to In Progress.' },
  { id: 'LOG-1007', action: 'Admin Login', category: 'Authentication', actor: 'Admin User', role: 'Admin', target: 'Admin Portal', time: 'Yesterday', date: '2026-12-22', severity: 'Success', details: 'An administrator successfully signed in to the demo portal.' },
  { id: 'LOG-1008', action: 'Police Verification Rejected', category: 'Police Verification', actor: 'Admin User', role: 'Admin', target: 'OFF-2050 · Demo Officer', time: 'Yesterday', date: '2026-12-22', severity: 'Warning', details: 'A police registration application was rejected during administrative verification.' },
  { id: 'LOG-1009', action: 'Incident Resolved', category: 'Incident Management', actor: 'Officer Priya', role: 'Police', target: 'CS-2026-009 · Lost Wallet', time: 'Dec 21, 2026', date: '2026-12-21', severity: 'Success', details: 'The incident was marked as resolved by the assigned officer.' },
  { id: 'LOG-1010', action: 'Citizen Profile Updated', category: 'Citizen Management', actor: 'Admin User', role: 'Admin', target: 'CIV-1008 · Demo Citizen', time: 'Dec 21, 2026', date: '2026-12-21', severity: 'Info', details: 'Citizen profile information was updated.' },
];

const categories = [
  'All Activities',
  'Authentication',
  'Incident Management',
  'Police Verification',
  'Citizen Management',
  'Station Management',
];

export default function AuditLogs() {
  const [logs, setLogs] = useState(initialLogs);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All Activities');
  const [severity, setSeverity] = useState('All');
  const [selectedLog, setSelectedLog] = useState(null);

  const filteredLogs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return logs.filter((log) => {
      const matchesSearch = !query || [
        log.id, log.action, log.actor, log.role, log.target, log.category
      ].some((value) => value.toLowerCase().includes(query));

      return matchesSearch &&
        (category === 'All Activities' || log.category === category) &&
        (severity === 'All' || log.severity === severity);
    });
  }, [logs, search, category, severity]);

  const exportCSV = () => {
    const headers = ['ID', 'Action', 'Category', 'Actor', 'Role', 'Target', 'Time', 'Date', 'Severity'];
    const rows = filteredLogs.map((log) => [
      log.id, log.action, log.category, log.actor, log.role,
      log.target, log.time, log.date, log.severity
    ]);

    const escapeCSV = (value) =>
      `"${String(value).replace(/"/g, '""')}"`;

    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCSV).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'civicshield-audit-logs-demo.csv';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const clearFilters = () => {
    setSearch('');
    setCategory('All Activities');
    setSeverity('All');
  };

  const adminCount = logs.filter((log) => log.role === 'Admin').length;
  const securityCount = logs.filter((log) => log.category === 'Authentication').length;
  const warningCount = logs.filter((log) => log.severity === 'Warning').length;

  return (
    <div className="audit-page">
      <div className="audit-header">
        <div>
          <div className="eyebrow">SYSTEM TRANSPARENCY & SECURITY</div>
          <h1>Audit Logs</h1>
          <p>Monitor administrative actions and important system activities.</p>
        </div>
        <button className="audit-export-btn" onClick={exportCSV}>
          ↓ Export CSV
        </button>
      </div>

      <section className="audit-stats">
        <article className="audit-stat">
          <div className="audit-stat-icon purple">▤</div>
          <span>Total Activities</span>
          <strong>{logs.length}</strong>
          <small>Recorded demo events</small>
        </article>
        <article className="audit-stat">
          <div className="audit-stat-icon green">♙</div>
          <span>Admin Activities</span>
          <strong>{adminCount}</strong>
          <small>Administrator actions</small>
        </article>
        <article className="audit-stat">
          <div className="audit-stat-icon blue">⌑</div>
          <span>Authentication Events</span>
          <strong>{securityCount}</strong>
          <small>Login-related events</small>
        </article>
        <article className="audit-stat">
          <div className="audit-stat-icon orange">⚠</div>
          <span>Security Warnings</span>
          <strong>{warningCount}</strong>
          <small>Events requiring attention</small>
        </article>
      </section>

      <section className="audit-panel">
        <div className="audit-panel-heading">
          <div>
            <h2>Activity History</h2>
            <p>Search and review recorded system activities.</p>
          </div>
          <span className="audit-record-count">{filteredLogs.length} records</span>
        </div>

        <div className="audit-filters">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search ID, user, action or target..."
            aria-label="Search audit logs"
          />

          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>

          <select value={severity} onChange={(event) => setSeverity(event.target.value)}>
            <option value="All">All severity</option>
            <option value="Success">Success</option>
            <option value="Info">Info</option>
            <option value="Warning">Warning</option>
          </select>

          <button className="audit-clear-btn" onClick={clearFilters}>Clear</button>
        </div>

        <div className="audit-table-wrap">
          <table className="audit-table">
            <thead>
              <tr>
                <th>ACTIVITY</th>
                <th>USER</th>
                <th>TARGET</th>
                <th>DATE / TIME</th>
                <th>SEVERITY</th>
                <th>DETAILS</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id}>
                  <td>
                    <strong>{log.action}</strong>
                    <small>{log.id} · {log.category}</small>
                  </td>
                  <td>
                    <strong>{log.actor}</strong>
                    <small>{log.role}</small>
                  </td>
                  <td>{log.target}</td>
                  <td>
                    <strong>{log.time}</strong>
                    <small>{log.date}</small>
                  </td>
                  <td>
                    <span className={`audit-severity ${log.severity.toLowerCase()}`}>
                      {log.severity}
                    </span>
                  </td>
                  <td>
                    <button className="audit-view-btn" onClick={() => setSelectedLog(log)}>
                      View details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredLogs.length === 0 && (
            <div className="audit-empty">
              <span>⌕</span>
              <strong>No matching activities</strong>
              <p>Try changing your search or filters.</p>
            </div>
          )}
        </div>
      </section>

      <div className="audit-notice">
        <strong>Demo mode:</strong> These records are sample audit events stored in frontend state.
        Actual audit logs must be generated and stored by the backend. They should be immutable,
        access-controlled and timestamped server-side.
      </div>

      {selectedLog && (
        <div className="audit-modal-overlay" onClick={() => setSelectedLog(null)}>
          <section className="audit-modal" onClick={(event) => event.stopPropagation()}>
            <div className="audit-modal-header">
              <div>
                <div className="eyebrow">ACTIVITY RECORD</div>
                <h2>Audit Details</h2>
              </div>
              <button onClick={() => setSelectedLog(null)} aria-label="Close">✕</button>
            </div>

            <div className="audit-detail-grid">
              <div><span>Log ID</span><strong>{selectedLog.id}</strong></div>
              <div><span>Activity</span><strong>{selectedLog.action}</strong></div>
              <div><span>Category</span><strong>{selectedLog.category}</strong></div>
              <div><span>Performed by</span><strong>{selectedLog.actor}</strong></div>
              <div><span>User role</span><strong>{selectedLog.role}</strong></div>
              <div><span>Target</span><strong>{selectedLog.target}</strong></div>
              <div><span>Date</span><strong>{selectedLog.date}</strong></div>
              <div><span>Time</span><strong>{selectedLog.time}</strong></div>
              <div><span>Severity</span><strong>{selectedLog.severity}</strong></div>
            </div>

            <div className="audit-description">
              <span>Activity description</span>
              <p>{selectedLog.details}</p>
            </div>

            <button className="audit-modal-close" onClick={() => setSelectedLog(null)}>
              Close details
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
