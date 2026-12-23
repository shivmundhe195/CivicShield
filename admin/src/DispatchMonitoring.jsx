import { useEffect, useState } from 'react'
import './DispatchMonitoring.css'

const initialIncidents = [
  {
    id: 'CS-2026-101',
    title: 'Road Accident',
    category: 'Accident',
    location: 'Central City Road',
    priority: 'Critical',
    submitted: Date.now() - 7 * 60 * 1000,
    radius: 25,
    notified10: 3,
    notified25: 4,
    assigned: null,
    status: 'Unassigned',
    expanded: true
  },
  {
    id: 'CS-2026-102',
    title: 'Street Harassment',
    category: 'Harassment',
    location: 'Market Area',
    priority: 'High',
    submitted: Date.now() - 2 * 60 * 1000,
    radius: 10,
    notified10: 4,
    notified25: 0,
    assigned: null,
    status: 'Waiting for officer',
    expanded: false
  },
  {
    id: 'CS-2026-103',
    title: 'Suspicious Activity',
    category: 'Public Safety',
    location: 'Green Park',
    priority: 'Medium',
    submitted: Date.now() - 9 * 60 * 1000,
    radius: 25,
    notified10: 2,
    notified25: 3,
    assigned: 'Officer Rahul Patil',
    status: 'Assigned',
    expanded: true
  },
  {
    id: 'CS-2026-104',
    title: 'Missing Person',
    category: 'Missing Person',
    location: 'Railway Station',
    priority: 'High',
    submitted: Date.now() - 1 * 60 * 1000,
    radius: 10,
    notified10: 3,
    notified25: 0,
    assigned: null,
    status: 'Waiting for officer',
    expanded: false
  },
  {
    id: 'CS-2026-105',
    title: 'Vehicle Theft',
    category: 'Theft',
    location: 'Shivaji Nagar',
    priority: 'Medium',
    submitted: Date.now() - 12 * 60 * 1000,
    radius: 25,
    notified10: 3,
    notified25: 2,
    assigned: 'Officer Amit Deshmukh',
    status: 'Officer on the way',
    expanded: true
  }
]

const initialOfficers = [
  { id: 1, name: 'Officer Rahul Patil', badge: 'MH-2041', distance: 2.4, availability: 'Available', verified: true },
  { id: 2, name: 'Officer Sneha Jadhav', badge: 'MH-2087', distance: 4.1, availability: 'Available', verified: true },
  { id: 3, name: 'Officer Amit Deshmukh', badge: 'MH-2018', distance: 7.6, availability: 'Available', verified: true },
  { id: 4, name: 'Officer Kiran Shinde', badge: 'MH-2134', distance: 12.5, availability: 'Available', verified: true },
  { id: 5, name: 'Officer Nikhil Pawar', badge: 'MH-2190', distance: 18.2, availability: 'Available', verified: true },
  { id: 6, name: 'Officer Priya More', badge: 'MH-2251', distance: 22.7, availability: 'Busy', verified: true },
  { id: 7, name: 'Officer Sameer Khan', badge: 'MH-2298', distance: 8.2, availability: 'Unavailable', verified: true }
]

function DispatchMonitoring() {
  const [incidents, setIncidents] = useState(initialIncidents)
  const [officers] = useState(initialOfficers)
  const [selected, setSelected] = useState(initialIncidents[0].id)
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [now, setNow] = useState(Date.now())
  const [showAssign, setShowAssign] = useState(false)
  const [assignmentIncident, setAssignmentIncident] = useState(null)
  const [selectedOfficer, setSelectedOfficer] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const elapsed = incident => Math.max(0, Math.floor((now - incident.submitted) / 1000))
  const remaining = incident => Math.max(0, 300 - elapsed(incident))
  const isEscalated = incident => incident.expanded || elapsed(incident) >= 300

  const visibleIncidents = incidents.filter(incident => {
    const matchesSearch = `${incident.id} ${incident.title} ${incident.location}`.toLowerCase().includes(search.toLowerCase())
    const matchesFilter =
      filter === 'All' ||
      (filter === 'Unassigned' && !incident.assigned) ||
      (filter === 'Escalated' && isEscalated(incident)) ||
      (filter === 'Assigned' && !!incident.assigned)
    return matchesSearch && matchesFilter
  })

  const activeIncident = incidents.find(item => item.id === selected) || incidents[0]

  const assignOfficer = () => {
    if (!assignmentIncident || !selectedOfficer) return

    const officer = officers.find(item => item.id === Number(selectedOfficer))
    if (!officer || officer.availability !== 'Available' || !officer.verified) {
      setMessage('This officer is not eligible for assignment.')
      return
    }

    setIncidents(previous => previous.map(item =>
      item.id === assignmentIncident.id && !item.assigned
        ? { ...item, assigned: officer.name, status: 'Assigned' }
        : item
    ))

    setSelected(assignmentIncident.id)
    setShowAssign(false)
    setSelectedOfficer('')
    setMessage('Demo assignment recorded. Backend atomic assignment is required for real dispatch.')
  }

  const expandRadius = incidentId => {
    setIncidents(previous => previous.map(item =>
      item.id === incidentId && !item.expanded
        ? { ...item, expanded: true, radius: 25, notified25: 4 }
        : item
    ))
    setMessage('Demo radius expanded to 25 KM. Only newly eligible officers are counted.')
  }

  const openAssignment = incident => {
    setAssignmentIncident(incident)
    setSelectedOfficer('')
    setShowAssign(true)
    setMessage('')
  }

  const formatTime = seconds => {
    const minutes = Math.floor(seconds / 60)
    const remainder = seconds % 60
    return `${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`
  }

  const stats = [
    { label: 'Total Dispatches', value: incidents.length, icon: '▤', tone: 'purple' },
    { label: 'Unassigned', value: incidents.filter(item => !item.assigned).length, icon: '◷', tone: 'orange' },
    { label: 'Assigned', value: incidents.filter(item => !!item.assigned).length, icon: '✓', tone: 'green' },
    { label: 'Escalated', value: incidents.filter(isEscalated).length, icon: '⚠', tone: 'red' }
  ]

  return (
    <div className="dispatch-page">
      <div className="dispatch-heading">
        <div>
          <div className="dispatch-eyebrow">SMART AUTOMATIC DISPATCH</div>
          <h1>Dispatch Monitoring</h1>
          <p>Monitor nearby officer alerts, assignment and incident escalation.</p>
        </div>
        <div className="dispatch-live"><span /> Dispatch monitoring demo</div>
      </div>

      <div className="dispatch-rule">
        <div className="dispatch-rule-icon">◎</div>
        <div>
          <strong>10 KM → 25 KM Smart Automatic Dispatch</strong>
          <p>Notify eligible officers within 10 KM. If no officer accepts within 5 minutes, notify Admin and expand the search to 25 KM.</p>
        </div>
      </div>

      <div className="dispatch-stats">
        {stats.map(item => (
          <div className="dispatch-stat" key={item.label}>
            <div className={`dispatch-stat-icon ${item.tone}`}>{item.icon}</div>
            <div><small>{item.label}</small><strong>{item.value}</strong></div>
          </div>
        ))}
      </div>

      <div className="dispatch-main-grid">
        <section className="dispatch-card dispatch-list-card">
          <div className="dispatch-card-heading">
            <div><h2>Incident Dispatch Queue</h2><p>Review incident assignment progress.</p></div>
            <span className="dispatch-record-count">{visibleIncidents.length} records</span>
          </div>

          <div className="dispatch-toolbar">
            <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search incident or location..." />
            <select value={filter} onChange={event => setFilter(event.target.value)}>
              <option>All</option>
              <option>Unassigned</option>
              <option>Assigned</option>
              <option>Escalated</option>
            </select>
          </div>

          <div className="dispatch-incident-list">
            {visibleIncidents.map(incident => {
              const escalated = isEscalated(incident)
              return (
                <button key={incident.id} className={`dispatch-incident ${selected === incident.id ? 'selected' : ''}`} onClick={() => setSelected(incident.id)}>
                  <div className="dispatch-incident-top">
                    <strong>{incident.title}</strong>
                    <span className={`dispatch-priority ${incident.priority.toLowerCase()}`}>{incident.priority}</span>
                  </div>
                  <small>{incident.id} · {incident.location}</small>
                  <div className="dispatch-incident-bottom">
                    <span className={incident.assigned ? 'dispatch-assigned' : 'dispatch-unassigned'}>{incident.assigned ? '✓ Assigned' : '● Unassigned'}</span>
                    <span>{escalated ? '25 KM' : '10 KM'} radius</span>
                  </div>
                  {!incident.assigned && <div className={`dispatch-countdown ${escalated ? 'expired' : ''}`}>{escalated ? 'Admin escalation required' : `Escalation in ${formatTime(remaining(incident))}`}</div>}
                </button>
              )
            })}
            {visibleIncidents.length === 0 && <div className="dispatch-empty">No matching incidents found.</div>}
          </div>
        </section>

        <section className="dispatch-card dispatch-detail-card">
          <div className="dispatch-card-heading">
            <div><h2>Dispatch Details</h2><p>Selected incident overview.</p></div>
            <span className="dispatch-detail-symbol">◎</span>
          </div>

          {activeIncident && (
            <>
              <div className="dispatch-detail-title">
                <div><span className="dispatch-detail-id">{activeIncident.id}</span><h3>{activeIncident.title}</h3><p>{activeIncident.category} · {activeIncident.location}</p></div>
                <span className={`dispatch-priority ${activeIncident.priority.toLowerCase()}`}>{activeIncident.priority}</span>
              </div>

              <div className="dispatch-detail-status">
                <span>Assignment status</span>
                <strong className={activeIncident.assigned ? 'dispatch-assigned' : 'dispatch-unassigned'}>{activeIncident.status}</strong>
              </div>

              <div className="dispatch-timeline">
                <div className="dispatch-timeline-item completed"><span>1</span><div><strong>Incident submitted</strong><small>Initial dispatch process started</small></div></div>
                <div className="dispatch-timeline-item completed"><span>2</span><div><strong>10 KM officer search</strong><small>{activeIncident.notified10} eligible officers notified (demo)</small></div></div>
                <div className={`dispatch-timeline-item ${isEscalated(activeIncident) ? 'completed' : 'pending'}`}><span>3</span><div><strong>5-minute escalation check</strong><small>{isEscalated(activeIncident) ? 'Escalation threshold reached' : `${formatTime(remaining(activeIncident))} remaining`}</small></div></div>
                <div className={`dispatch-timeline-item ${activeIncident.expanded ? 'completed' : 'pending'}`}><span>4</span><div><strong>25 KM expanded search</strong><small>{activeIncident.expanded ? `${activeIncident.notified25} additional officers notified (demo)` : 'Waiting for escalation'}</small></div></div>
                <div className={`dispatch-timeline-item ${activeIncident.assigned ? 'completed' : 'pending'}`}><span>5</span><div><strong>Officer assignment</strong><small>{activeIncident.assigned || 'Awaiting acceptance or admin assignment'}</small></div></div>
              </div>

              <div className="dispatch-radius-box">
                <div><span>Current search radius</span><strong>{activeIncident.radius} KM</strong></div>
                <div className="dispatch-radius-track"><span style={{ width: `${activeIncident.radius === 25 ? 100 : 40}%` }} /></div>
                <small>10 KM initial radius · 25 KM expanded radius</small>
              </div>

              {!activeIncident.assigned && (
                <div className="dispatch-actions">
                  {!activeIncident.expanded && elapsed(activeIncident) >= 300 && (
                    <button className="dispatch-secondary-button" onClick={() => expandRadius(activeIncident.id)}>Expand to 25 KM</button>
                  )}
                  {activeIncident.expanded && (
                    <div className="dispatch-admin-alert">⚠ Admin attention required: incident remains unassigned.</div>
                  )}
                  <button className="dispatch-primary-button" onClick={() => openAssignment(activeIncident)}>＋ Manual Assignment</button>
                </div>
              )}

              {activeIncident.assigned && (
                <div className="dispatch-officer-assigned">
                  <span>✓</span><div><strong>Primary officer assigned</strong><p>{activeIncident.assigned}</p></div>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      <section className="dispatch-card dispatch-officers-card">
        <div className="dispatch-card-heading">
          <div><h2>Officer Availability</h2><p>Demo officer eligibility and distance from incident location: {activeIncident?.location}</p></div>
          <span className="dispatch-record-count">{officers.filter(item => item.verified && item.availability === 'Available').length} eligible officers</span>
        </div>
        <div className="dispatch-officer-table-wrap">
          <table className="dispatch-officer-table">
            <thead><tr><th>Officer</th><th>Badge ID</th><th>Distance</th><th>Availability</th><th>Verification</th></tr></thead>
            <tbody>
              {officers.map(officer => (
                <tr key={officer.id}>
                  <td><strong>{officer.name}</strong></td>
                  <td>{officer.badge}</td>
                  <td>{officer.distance} KM</td>
                  <td><span className={`dispatch-availability ${officer.availability.toLowerCase()}`}>{officer.availability}</span></td>
                  <td><span className="dispatch-verified">✓ Verified</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="dispatch-demo-warning">Demo data only. Real officer locations, availability, notifications and eligibility must come from the secured backend.</div>
      </section>

      {message && <div className="dispatch-toast" role="status">{message}<button onClick={() => setMessage('')}>×</button></div>}

      {showAssign && assignmentIncident && (
        <div className="dispatch-modal-backdrop" onClick={() => setShowAssign(false)}>
          <div className="dispatch-modal" onClick={event => event.stopPropagation()}>
            <div className="dispatch-modal-heading"><div><h2>Manual Officer Assignment</h2><p>{assignmentIncident.id} · {assignmentIncident.title}</p></div><button onClick={() => setShowAssign(false)}>×</button></div>
            <div className="dispatch-modal-alert">Only verified and available officers can be selected in this demo.</div>
            <label className="dispatch-select-label">Select primary officer
              <select value={selectedOfficer} onChange={event => setSelectedOfficer(event.target.value)}>
                <option value="">Choose an eligible officer</option>
                {officers.filter(officer => officer.verified && officer.availability === 'Available').map(officer => (
                  <option key={officer.id} value={officer.id}>{officer.name} · {officer.distance} KM</option>
                ))}
              </select>
            </label>
            <div className="dispatch-modal-footer">
              <button className="dispatch-cancel-button" onClick={() => setShowAssign(false)}>Cancel</button>
              <button className="dispatch-primary-button" disabled={!selectedOfficer} onClick={assignOfficer}>Confirm Assignment</button>
            </div>
            <small className="dispatch-modal-note">Real assignment must use a backend atomic transaction so only one officer can become the primary assignee.</small>
          </div>
        </div>
      )}
    </div>
  )
}

export default DispatchMonitoring
