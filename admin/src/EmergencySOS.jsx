import { useMemo, useState } from 'react'
import './EmergencySOS.css'

const initialAlerts = [
  {
    id: 'SOS-2026-001',
    citizen: 'Aarav Kulkarni',
    phone: '98XXXXXX21',
    contact: 'Meera Kulkarni',
    contactPhone: '97XXXXXX45',
    location: 'CIDCO, Aurangabad',
    coordinates: '19.8762, 75.3433',
    time: 'Today, 10:42 AM',
    priority: 'Critical',
    status: 'Active',
    description: 'Citizen activated emergency SOS and requested immediate police assistance.',
    officer: ''
  },
  {
    id: 'SOS-2026-002',
    citizen: 'Anonymous Citizen',
    phone: 'Hidden',
    contact: 'Not available',
    contactPhone: 'Not available',
    location: 'Railway Station Road',
    coordinates: '19.8600, 75.3200',
    time: 'Today, 10:28 AM',
    priority: 'High',
    status: 'Acknowledged',
    description: 'Emergency assistance requested. Citizen identity is protected.',
    officer: 'Amit Sharma'
  },
  {
    id: 'SOS-2026-003',
    citizen: 'Priya Deshmukh',
    phone: '99XXXXXX12',
    contact: 'Sanjay Deshmukh',
    contactPhone: '98XXXXXX67',
    location: 'Garkheda Area',
    coordinates: '19.8550, 75.3500',
    time: 'Today, 09:55 AM',
    priority: 'Critical',
    status: 'Officer Dispatched',
    description: 'Citizen requested urgent assistance and shared current location.',
    officer: 'Rahul Patil'
  },
  {
    id: 'SOS-2026-004',
    citizen: 'Rohan Patil',
    phone: '96XXXXXX34',
    contact: 'Anita Patil',
    contactPhone: '95XXXXXX78',
    location: 'Jalna Road',
    coordinates: '19.8900, 75.3600',
    time: 'Today, 08:40 AM',
    priority: 'Medium',
    status: 'Resolved',
    description: 'Citizen confirmed that assistance was no longer required.',
    officer: 'Sneha Deshmukh'
  },
  {
    id: 'SOS-2026-005',
    citizen: 'Neha More',
    phone: '94XXXXXX56',
    contact: 'Ramesh More',
    contactPhone: '93XXXXXX89',
    location: 'Osmanpura',
    coordinates: '19.8700, 75.3300',
    time: 'Today, 08:15 AM',
    priority: 'High',
    status: 'Active',
    description: 'SOS alert received. Immediate verification and response required.',
    officer: ''
  }
]

const officers = [
  'Amit Sharma',
  'Rahul Patil',
  'Sneha Deshmukh',
  'Vikram Jadhav',
  'Priya More'
]

function EmergencySOS() {
  const [alerts, setAlerts] = useState(initialAlerts)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [selectedOfficer, setSelectedOfficer] = useState('')
  const [message, setMessage] = useState('')

  const filtered = useMemo(() => alerts.filter((alert) => {
    const query = search.toLowerCase()
    const matchesSearch = `${alert.id} ${alert.citizen} ${alert.location}`.toLowerCase().includes(query)
    const matchesStatus = statusFilter === 'All' || alert.status === statusFilter
    const matchesPriority = priorityFilter === 'All' || alert.priority === priorityFilter
    return matchesSearch && matchesStatus && matchesPriority
  }), [alerts, search, statusFilter, priorityFilter])

  const counts = {
    total: alerts.length,
    active: alerts.filter((item) => item.status === 'Active').length,
    responding: alerts.filter((item) => ['Acknowledged', 'Officer Dispatched'].includes(item.status)).length,
    resolved: alerts.filter((item) => item.status === 'Resolved').length
  }

  const updateAlert = (id, updates) => {
    setAlerts((current) => current.map((item) => item.id === id ? { ...item, ...updates } : item))
    setSelected((current) => current && current.id === id ? { ...current, ...updates } : current)
  }

  const acknowledge = () => {
    if (!selected) return
    updateAlert(selected.id, { status: 'Acknowledged' })
    setMessage('SOS alert acknowledged by Admin.')
  }

  const assignOfficer = () => {
    if (!selected || !selectedOfficer) {
      setMessage('Please select an officer first.')
      return
    }
    updateAlert(selected.id, { status: 'Officer Dispatched', officer: selectedOfficer })
    setMessage(`${selectedOfficer} assigned successfully in demo mode.`)
  }

  const resolveAlert = () => {
    if (!selected) return
    updateAlert(selected.id, { status: 'Resolved' })
    setMessage('SOS alert marked as resolved.')
  }

  const openAlert = (alert) => {
    setSelected(alert)
    setSelectedOfficer(alert.officer || '')
    setMessage('')
  }

  return (
    <div className="sos-page">
      <section className="sos-heading">
        <div>
          <div className="sos-eyebrow">EMERGENCY RESPONSE CENTER</div>
          <h1>Emergency SOS Management</h1>
          <p>Monitor citizen emergency alerts and coordinate response actions.</p>
        </div>
        <div className="sos-live"><span /> Demo monitoring</div>
      </section>

      <section className="sos-stats">
        <div className="sos-stat">
          <span>Total SOS Alerts</span>
          <strong>{counts.total}</strong>
          <small>All recorded alerts</small>
        </div>
        <div className="sos-stat">
          <span>Active Alerts</span>
          <strong className="sos-red">{counts.active}</strong>
          <small>Require attention</small>
        </div>
        <div className="sos-stat">
          <span>Response Underway</span>
          <strong className="sos-orange">{counts.responding}</strong>
          <small>Acknowledged or dispatched</small>
        </div>
        <div className="sos-stat">
          <span>Resolved</span>
          <strong className="sos-green">{counts.resolved}</strong>
          <small>Marked as resolved</small>
        </div>
      </section>

      <section className="sos-list-panel">
        <div className="sos-list-heading">
          <div>
            <h2>SOS Alert Records</h2>
            <p>Review alerts and coordinate emergency response.</p>
          </div>
          <span>{filtered.length} records</span>
        </div>

        <div className="sos-filters">
          <label className="sos-search">
            <span>⌕</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search ID, citizen or location..."
            />
          </label>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="All">All statuses</option>
            <option value="Active">Active</option>
            <option value="Acknowledged">Acknowledged</option>
            <option value="Officer Dispatched">Officer Dispatched</option>
            <option value="Resolved">Resolved</option>
          </select>
          <select value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)}>
            <option value="All">All priorities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
          </select>
        </div>

        <div className="sos-table-scroll">
          <table className="sos-table">
            <thead>
              <tr>
                <th>ALERT ID / CITIZEN</th>
                <th>LOCATION</th>
                <th>TIME</th>
                <th>PRIORITY</th>
                <th>STATUS</th>
                <th>ASSIGNED OFFICER</th>
                <th>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((alert) => (
                <tr key={alert.id}>
                  <td><strong>{alert.id}</strong><small>{alert.citizen}</small></td>
                  <td>{alert.location}</td>
                  <td>{alert.time}</td>
                  <td><span className={`sos-priority ${alert.priority.toLowerCase()}`}>{alert.priority}</span></td>
                  <td><span className={`sos-status ${alert.status.toLowerCase().replaceAll(' ', '-')}`}>{alert.status}</span></td>
                  <td>{alert.officer || <span className="sos-unassigned">Unassigned</span>}</td>
                  <td><button className="sos-view-button" onClick={() => openAlert(alert)}>View details</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="sos-empty">No SOS alerts match your filters.</div>}
        </div>
      </section>

      <div className="sos-demo-note">
        Demo data only. This screen does not receive real SOS signals, verify live GPS, contact emergency contacts, or dispatch real police officers.
      </div>

      {selected && (
        <div className="sos-modal-backdrop" onClick={() => setSelected(null)}>
          <section className="sos-modal" onClick={(event) => event.stopPropagation()}>
            <div className="sos-modal-heading">
              <div>
                <div className="sos-eyebrow">SOS ALERT DETAILS</div>
                <h2>{selected.id}</h2>
                <small>{selected.time}</small>
              </div>
              <button className="sos-close" onClick={() => setSelected(null)}>×</button>
            </div>

            <div className="sos-detail-grid">
              <div><span>Citizen</span><strong>{selected.citizen}</strong></div>
              <div><span>Citizen phone</span><strong>{selected.phone}</strong></div>
              <div><span>Emergency contact</span><strong>{selected.contact}</strong></div>
              <div><span>Emergency contact phone</span><strong>{selected.contactPhone}</strong></div>
              <div><span>Priority</span><strong>{selected.priority}</strong></div>
              <div><span>Status</span><strong>{selected.status}</strong></div>
              <div><span>Location</span><strong>{selected.location}</strong></div>
              <div><span>Coordinates</span><strong>{selected.coordinates}</strong></div>
            </div>

            <div className="sos-description">
              <span>Alert description</span>
              <p>{selected.description}</p>
            </div>

            <div className="sos-assignment">
              <strong>Response coordination</strong>
              <p>Assign an officer to this emergency alert.</p>
              <select value={selectedOfficer} onChange={(event) => setSelectedOfficer(event.target.value)}>
                <option value="">Select police officer</option>
                {officers.map((officer) => <option key={officer} value={officer}>{officer}</option>)}
              </select>
              <button className="sos-primary-button" onClick={assignOfficer}>Assign Officer</button>
              {selected.officer && <div className="sos-assigned">Assigned officer: {selected.officer}</div>}
            </div>

            <div className="sos-modal-actions">
              <button className="sos-secondary-button" onClick={acknowledge} disabled={selected.status !== 'Active'}>Acknowledge</button>
              <button className="sos-resolve-button" onClick={resolveAlert} disabled={selected.status === 'Resolved'}>Mark Resolved</button>
            </div>
            {message && <div className="sos-message">{message}</div>}
            <div className="sos-modal-disclaimer">Actions are stored only in this browser session. Backend integration is pending.</div>
          </section>
        </div>
      )}
    </div>
  )
}

export default EmergencySOS
