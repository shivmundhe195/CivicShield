import { useState } from 'react'
import './App.css'
import AdminIncidents from './AdminIncidents.jsx'
import PoliceVerification from './PoliceVerification.jsx'
import PoliceStations from './PoliceStations.jsx'
import CitizenManagement from './CitizenManagement.jsx'
import AnalyticsDashboard from './Analytics.jsx'
import AuditLogs from './AuditLogs.jsx'
import AdminSettings from './AdminSettings.jsx'
import DispatchMonitoring from './DispatchMonitoring.jsx'
import EmergencySOS from './EmergencySOS.jsx'
import EmergencyContacts from './EmergencyContacts.jsx'
import Notifications from './Notifications.jsx'
import RoleManagement from './RoleManagement.jsx'
import SystemConfiguration from './SystemConfiguration.jsx'

const initialIncidents = [
  { id: 'CS-2026-001', title: 'Road Accident', location: 'Main City Road', priority: 'Critical', status: 'Pending', time: '10:30 AM' },
  { id: 'CS-2026-002', title: 'Street Light Issue', location: 'Central Market', priority: 'Medium', status: 'In Progress', time: '09:15 AM' },
  { id: 'CS-2026-003', title: 'Lost Wallet', location: 'Railway Station', priority: 'Low', status: 'Resolved', time: 'Yesterday' },
  { id: 'CS-2026-004', title: 'Suspicious Activity', location: 'Green Park', priority: 'Critical', status: 'Pending', time: 'Yesterday' },
  { id: 'CS-2026-005', title: 'Noise Complaint', location: 'Shivaji Nagar', priority: 'Medium', status: 'In Progress', time: 'Yesterday' },
]

const navigation = [
  { name: 'Overview', icon: '◫' },
  { name: 'Incidents', icon: '▤' },
  { name: 'Police Verification', icon: '♙' },
  { name: 'Citizens', icon: '♧' },
  { name: 'Police Stations', icon: '⌂' },
  { name: 'Analytics', icon: '▥' },
  { name: 'Audit Logs', icon: '◷' },
  { name: 'Admin Settings', icon: '⚙' },
  { name: 'Dispatch Monitoring', icon: '◎' },
  { name: 'Emergency SOS', icon: '🚨' },
  { name: 'Emergency Contacts', icon: '♡' },
  { name: 'Notifications', icon: '♧' },
  { name: 'Role & Permissions', icon: '⚿' },
  { name: 'System Configuration', icon: '⚙' },
]

function App() {
  const [dark, setDark] = useState(false)
  const [loggedIn, setLoggedIn] = useState(false)
  const [email, setEmail] = useState('admin@civicshield.in')
  const [password, setPassword] = useState('Admin@123')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [activePage, setActivePage] = useState('Overview')
  const [search, setSearch] = useState('')
  const [notifications, setNotifications] = useState(false)

  const login = (event) => {
    event.preventDefault()
    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    if (email === 'admin@civicshield.in' && password === 'Admin@123') {
      setError('')
      setLoggedIn(true)
    } else {
      setError('Invalid demo credentials. Use the credentials shown below.')
    }
  }

  const filteredIncidents = initialIncidents.filter((incident) =>
    `${incident.id} ${incident.title} ${incident.location} ${incident.status}`.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className={dark ? 'app dark' : 'app'}>
      {!loggedIn ? (
        <main className="login-layout">
          <section className="login-brand">
            <div className="brand-logo">C<span>✦</span></div>
            <div className="brand-copy">
              <div className="eyebrow">CITIZEN SAFETY PLATFORM</div>
              <h1>Building safer<br />communities together.</h1>
              <p>A centralized command center for incident monitoring, police coordination and community safety.</p>
            </div>
            <div className="brand-bottom">CivicShield <span>•</span> Secure Administration</div>
              <div className="brand-orb orb-one"></div>
              <div className="brand-orb orb-two"></div>
          </section>

          <section className="login-side">
            <button className="theme-button login-theme" onClick={() => setDark(!dark)} aria-label="Toggle theme">
              {dark ? '☀' : '☾'}
            </button>
            <form className="login-card" onSubmit={login}>
              <div className="login-icon">♙</div>
              <div className="eyebrow">ADMINISTRATION PORTAL</div>
              <h2>Welcome back</h2>
              <p className="muted">Sign in to access your admin workspace.</p>

              <label htmlFor="email">Email address</label>
              <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@example.com" />

              <label htmlFor="password">Password</label>
              <div className="password-field">
                <input id="password" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? 'Hide' : 'Show'}</button>
              </div>

              {error && <div className="form-error">{error}</div>}

              <button className="primary-button login-submit" type="submit">Sign In <span>→</span></button>

              <div className="demo-box">
                <strong>Demo credentials</strong>
                <span>Email: admin@civicshield.in</span>
                <span>Password: Admin@123</span>
              </div>
              <div className="login-footer">Protected administration interface · Demo mode</div>
            </form>
          </section>
        </main>
      ) : (
        <div className="dashboard-layout">
          <aside className="sidebar">
            <div className="sidebar-brand">
              <div className="brand-logo small-logo">C<span>✦</span></div>
              <div><strong>CivicShield</strong><small>ADMIN CONSOLE</small></div>
            </div>

            <div className="nav-label">WORKSPACE</div>
            <nav>
              {navigation.map((item) => (
                <button key={item.name} className={activePage === item.name ? 'nav-item active' : 'nav-item'} onClick={() => setActivePage(item.name)}>
                  <span className="nav-icon">{item.icon}</span>{item.name}
                  {item.name === 'Police Verification' && <span className="nav-count">4</span>}
                </button>
              ))}
            </nav>

            <div className="sidebar-bottom">
              <div className="sidebar-help"><span>✧</span><strong>Need assistance?</strong><small>Visit the admin help center.</small></div>
              <button className="nav-item logout-button" onClick={() => { setLoggedIn(false); setActivePage('Overview') }}>↪ <span>Sign Out</span></button>
              <div className="admin-profile"><div className="avatar">A</div><div><strong>System Admin</strong><small>Super Administrator</small></div><span className="profile-dots">•••</span></div>
            </div>
          </aside>

          <main className="main-area">
            <header className="topbar">
              <div className="breadcrumb">CivicShield <span>/</span> <strong>{activePage}</strong></div>
              <div className="topbar-actions">
                <div className="system-status"><span></span> System Operational</div>
                <button className="theme-button" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? '☀' : '☾'}</button>
                <div className="notification-wrap">
                  <button className="icon-button" onClick={() => setNotifications(!notifications)}>♧<i></i></button>
                  {notifications && <div className="notification-popover"><strong>Notifications</strong><p>4 police profiles awaiting verification.</p><p>2 incidents are currently unassigned.</p></div>}
                </div>
                <div className="top-avatar">A</div>
              </div>
            </header>

            <div className="page-content">
              {activePage === 'System Configuration' ? <SystemConfiguration /> : activePage === 'Role & Permissions' ? <RoleManagement /> : activePage === 'Notifications' ? <Notifications /> : activePage === 'Emergency Contacts' ? <EmergencyContacts /> : activePage === 'Emergency SOS' ? <EmergencySOS /> : activePage === 'Dispatch Monitoring' ? <DispatchMonitoring /> : activePage === 'Admin Settings' ? <AdminSettings /> : activePage === 'Audit Logs' ? <AuditLogs /> : activePage === 'Analytics' ? <AnalyticsDashboard /> : activePage === 'Citizens' ? <CitizenManagement /> : activePage === 'Police Verification' ? <PoliceVerification /> : activePage === 'Police Stations' ? <PoliceStations /> : activePage === 'Incidents' ? <AdminIncidents /> : activePage === 'Overview' ? (
                <>
                  <section className="welcome-row">
                    <div><div className="eyebrow">WEDNESDAY, DECEMBER 23, 2026</div><h1>Good morning, Admin <span>✦</span></h1><p>Here is what's happening across your safety network today.</p></div>
                    <button className="outline-button" onClick={() => setActivePage('Incidents')}>View all incidents <span>→</span></button>
                  </section>

                  <section className="stats-grid">
                    <StatCard label="Total Incidents" value="1,284" change="+12.8%" icon="▤" tone="purple" note="vs. last month" />
                    <StatCard label="Pending Incidents" value="86" change="+4.2%" icon="◷" tone="orange" note="vs. last month" />
                    <StatCard label="Active Officers" value="248" change="+8.1%" icon="♙" tone="blue" note="vs. last month" />
                    <StatCard label="Resolved Incidents" value="1,042" change="+16.4%" icon="✓" tone="green" note="vs. last month" />
                  </section>

                  <section className="content-grid">
                    <div className="panel incidents-panel">
                      <div className="panel-heading"><div><h2>Recent Incidents</h2><p>Latest reports received from citizens</p></div><button className="text-button" onClick={() => setActivePage('Incidents')}>View all →</button></div>
                      <div className="table-toolbar"><div className="search-box"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search incidents..." /></div><span className="result-count">{filteredIncidents.length} records</span></div>
                      <div className="table-scroll">
                        <table>
                          <thead><tr><th>INCIDENT</th><th>LOCATION</th><th>PRIORITY</th><th>STATUS</th><th>REPORTED</th></tr></thead>
                          <tbody>
                            {filteredIncidents.map((incident) => (
                              <tr key={incident.id}>
                                <td><strong>{incident.title}</strong><small>{incident.id}</small></td>
                                <td>{incident.location}</td>
                                <td><span className={`priority ${incident.priority.toLowerCase()}`}>{incident.priority}</span></td>
                                <td><span className={`status ${incident.status.toLowerCase().replace(' ', '-')}`}>{incident.status}</span></td>
                                <td>{incident.time}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        {filteredIncidents.length === 0 && <div className="empty-state">No incidents match your search.</div>}
                      </div>
                    </div>

                    <div className="right-column">
                      <div className="panel attention-panel">
                        <div className="panel-heading"><div><h2>Needs Attention</h2><p>Items requiring admin action</p></div><span className="attention-icon">!</span></div>
                        <div className="attention-item"><div className="attention-symbol orange-symbol">◷</div><div><strong>Unassigned incidents</strong><small>2 incidents need officer assignment</small></div><b>2</b></div>
                        <div className="attention-item"><div className="attention-symbol purple-symbol">♙</div><div><strong>Police verification</strong><small>4 profiles awaiting approval</small></div><b>4</b></div>
                        <button className="attention-button" onClick={() => setActivePage('Incidents')}>Review pending items <span>→</span></button>
                      </div>

                      <div className="panel activity-panel">
                        <div className="panel-heading"><div><h2>Platform Activity</h2><p>Recent system updates</p></div></div>
                        <div className="activity-item"><span className="activity-dot green-dot"></span><div><strong>Incident resolved</strong><small>CS-2026-003 · 20 min ago</small></div></div>
                        <div className="activity-item"><span className="activity-dot purple-dot"></span><div><strong>New report submitted</strong><small>Road Accident · 45 min ago</small></div></div>
                        <div className="activity-item"><span className="activity-dot blue-dot"></span><div><strong>Officer registered</strong><small>Verification pending · 1 hr ago</small></div></div>
                      </div>
                    </div>
                  </section>
                  <div className="demo-notice">Demo dashboard · Statistics and incident records are sample data, not live operational information.</div>
                </>
              ) : (
                <section className="panel module-placeholder">
                  <div className="module-icon">✦</div>
                  <div className="eyebrow">ADMIN WORKSPACE</div>
                  <h1>{activePage}</h1>
                  <p>This module is planned for the next implementation stage.</p>
                  <button className="primary-button" onClick={() => setActivePage('Overview')}>Back to Overview</button>
                </section>
              )}
            </div>
          </main>
        </div>
      )}
    </div>
  )
}

function StatCard({ label, value, change, icon, tone, note }) {
  return (
    <article className="stat-card">
      <div className="stat-top"><span>{label}</span><span className={`stat-icon ${tone}`}>{icon}</span></div>
      <div className="stat-value">{value}</div>
      <div className="stat-change"><strong>↗ {change}</strong><span>{note}</span></div>
    </article>
  )
}

export default App


















