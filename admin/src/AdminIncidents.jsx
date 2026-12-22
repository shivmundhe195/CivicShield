import { useMemo, useState } from 'react'
import './AdminIncidents.css'

const initialData = [
  { id: 'CS-2026-001', title: 'Road Accident', category: 'Accident', location: 'Main City Road', priority: 'Critical', status: 'Pending', time: '10:30 AM', description: 'A road accident has been reported near the main city road. Immediate assistance is requested.', citizen: 'Anonymous Citizen', assigned: '', distance: '3.2 KM' },
  { id: 'CS-2026-002', title: 'Street Light Issue', category: 'Public Disturbance', location: 'Central Market', priority: 'Medium', status: 'In Progress', time: '09:15 AM', description: 'Street lights are not working in the market area.', citizen: 'Rahul K.', assigned: 'Amit Sharma', distance: '4.8 KM' },
  { id: 'CS-2026-003', title: 'Lost Wallet', category: 'Lost & Found', location: 'Railway Station', priority: 'Low', status: 'Resolved', time: 'Yesterday', description: 'A wallet was reported missing near the railway station.', citizen: 'Priya M.', assigned: 'Sneha Deshmukh', distance: '2.1 KM' },
  { id: 'CS-2026-004', title: 'Suspicious Activity', category: 'Suspicious Activity', location: 'Green Park', priority: 'Critical', status: 'Pending', time: 'Yesterday', description: 'A suspicious activity report has been received from Green Park.', citizen: 'Anonymous Citizen', assigned: '', distance: '6.5 KM' },
  { id: 'CS-2026-005', title: 'Noise Complaint', category: 'Public Disturbance', location: 'Shivaji Nagar', priority: 'Medium', status: 'In Progress', time: 'Yesterday', description: 'A noise complaint has been reported in a residential area.', citizen: 'Citizen 104', assigned: 'Rahul Patil', distance: '5.4 KM' },
  { id: 'CS-2026-006', title: 'Harassment Complaint', category: 'Harassment', location: 'Station Road', priority: 'Critical', status: 'Pending', time: 'Yesterday', description: 'A harassment incident has been submitted for review.', citizen: 'Private Report', assigned: '', distance: '7.2 KM' },
]

const officers = [
  { name: 'Amit Sharma', badge: 'MH-1001', station: 'City Police Station', availability: 'Available' },
  { name: 'Rahul Patil', badge: 'MH-1002', station: 'Central Police Station', availability: 'Busy' },
  { name: 'Sneha Deshmukh', badge: 'MH-1003', station: 'City Police Station', availability: 'Available' },
  { name: 'Vikram Jadhav', badge: 'MH-1004', station: 'East Police Station', availability: 'Off Duty' },
  { name: 'Priya More', badge: 'MH-1005', station: 'Central Police Station', availability: 'Available' },
]

function AdminIncidents() {
  const [incidents, setIncidents] = useState(initialData)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [assignmentFilter, setAssignmentFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [selectedOfficer, setSelectedOfficer] = useState('')
  const [message, setMessage] = useState('')

  const filtered = useMemo(() => incidents.filter((incident) => {
    const matchesSearch = `${incident.id} ${incident.title} ${incident.location} ${incident.category}`.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === 'All' || incident.status === statusFilter
    const matchesPriority = priorityFilter === 'All' || incident.priority === priorityFilter
    const matchesAssignment = assignmentFilter === 'All' || (assignmentFilter === 'Unassigned' ? !incident.assigned : Boolean(incident.assigned))
    return matchesSearch && matchesStatus && matchesPriority && matchesAssignment
  }), [incidents, search, statusFilter, priorityFilter, assignmentFilter])

  const counts = {
    total: incidents.length,
    pending: incidents.filter((item) => item.status === 'Pending').length,
    unassigned: incidents.filter((item) => !item.assigned).length,
    resolved: incidents.filter((item) => item.status === 'Resolved').length,
  }

  const assignOfficer = () => {
    if (!selected || !selectedOfficer) {
      setMessage('Please select an officer first.')
      return
    }

    const officer = officers.find((item) => item.badge === selectedOfficer)

    if (!officer || officer.availability !== 'Available') {
      setMessage('Only available officers can be selected in this demo.')
      return
    }

    if (selected.assigned) {
      setMessage('This incident already has an assigned officer.')
      return
    }

    const updated = incidents.map((item) => item.id === selected.id ? { ...item, assigned: officer.name, status: 'In Progress' } : item)
    setIncidents(updated)
    setSelected({ ...selected, assigned: officer.name, status: 'In Progress' })
    setSelectedOfficer('')
    setMessage(`${officer.name} assigned successfully in demo mode.`)
  }

  const closeDetails = () => {
    setSelected(null)
    setSelectedOfficer('')
    setMessage('')
  }

  return (
    <section className="admin-incidents">
      <div className="incident-page-heading">
        <div>
          <div className="eyebrow">INCIDENT OPERATIONS</div>
          <h1>Incident Management</h1>
          <p>Monitor citizen reports and coordinate officer assignments.</p>
        </div>
        <div className="incident-live-label"><span></span> Demo records</div>
      </div>

      <div className="incident-stat-grid">
        <div className="incident-stat"><span>Total Incidents</span><strong>{counts.total}</strong><small>All recorded reports</small></div>
        <div className="incident-stat"><span>Pending</span><strong>{counts.pending}</strong><small>Awaiting action</small></div>
        <div className="incident-stat"><span>Unassigned</span><strong>{counts.unassigned}</strong><small>Need officer assignment</small></div>
        <div className="incident-stat"><span>Resolved</span><strong>{counts.resolved}</strong><small>Closed reports</small></div>
      </div>

      <div className="incident-list-panel">
        <div className="incident-list-heading">
          <div><h2>All Incidents</h2><p>Search, filter and review submitted reports.</p></div>
          <span className="incident-record-count">{filtered.length} records</span>
        </div>

        <div className="incident-filters">
          <div className="incident-search"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search ID, title or location..." /></div>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="All">All Statuses</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>
          <select value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)}>
            <option value="All">All Priorities</option>
            <option>Critical</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          <select value={assignmentFilter} onChange={(event) => setAssignmentFilter(event.target.value)}>
            <option value="All">All Assignments</option>
            <option value="Unassigned">Unassigned</option>
            <option value="Assigned">Assigned</option>
          </select>
        </div>

        <div className="incident-table-scroll">
          <table className="admin-incident-table">
            <thead><tr><th>INCIDENT</th><th>LOCATION</th><th>PRIORITY</th><th>STATUS</th><th>OFFICER</th><th>REPORTED</th><th>ACTION</th></tr></thead>
            <tbody>
              {filtered.map((incident) => (
                <tr key={incident.id}>
                  <td><strong>{incident.title}</strong><small>{incident.id}</small></td>
                  <td>{incident.location}</td>
                  <td><span className={`priority ${incident.priority.toLowerCase()}`}>{incident.priority}</span></td>
                  <td><span className={`status ${incident.status.toLowerCase().replace(' ', '-')}`}>{incident.status}</span></td>
                  <td>{incident.assigned || <span className="not-assigned">Unassigned</span>}</td>
                  <td>{incident.time}</td>
                  <td><button className="incident-view-button" onClick={() => { setSelected(incident); setMessage('') }}>View details</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="incident-empty">No incidents match the selected filters.</div>}
        </div>
      </div>

      <div className="incident-demo-note">Demo mode: incident records and officer assignments are stored only in the current browser session. No real police officer is notified or dispatched.</div>

      {selected && (
        <div className="incident-modal-backdrop" onClick={closeDetails}>
          <section className="incident-modal" role="dialog" aria-modal="true" aria-labelledby="incident-modal-title" onClick={(event) => event.stopPropagation()}>
            <div className="incident-modal-heading">
              <div><div className="eyebrow">INCIDENT DETAILS</div><h2 id="incident-modal-title">{selected.title}</h2><small>{selected.id}</small></div>
              <button className="incident-close" onClick={closeDetails} aria-label="Close">×</button>
            </div>

            <div className="incident-detail-grid">
              <div><span>Category</span><strong>{selected.category}</strong></div>
              <div><span>Priority</span><strong><span className={`priority ${selected.priority.toLowerCase()}`}>{selected.priority}</span></strong></div>
              <div><span>Location</span><strong>{selected.location}</strong></div>
              <div><span>Reported</span><strong>{selected.time}</strong></div>
              <div><span>Citizen</span><strong>{selected.citizen}</strong></div>
              <div><span>Status</span><strong>{selected.status}</strong></div>
            </div>

            <div className="incident-description"><span>Description</span><p>{selected.description}</p></div>

            <div className="incident-assignment-box">
              <div className="eyebrow">OFFICER ASSIGNMENT</div>
              {selected.assigned ? (
                <div className="assigned-confirmation"><span>✓</span><div><strong>{selected.assigned}</strong><small>Primary officer assigned in demo mode</small></div></div>
              ) : (
                <>
                  <p>Select an available officer to manually assign this incident.</p>
                  <select value={selectedOfficer} onChange={(event) => { setSelectedOfficer(event.target.value); setMessage('') }}>
                    <option value="">Select an available officer</option>
                    {officers.filter((officer) => officer.availability === 'Available').map((officer) => <option key={officer.badge} value={officer.badge}>{officer.name} · {officer.badge} · {officer.station}</option>)}
                  </select>
                  <button className="primary-button assign-officer-button" onClick={assignOfficer}>Confirm Assignment →</button>
                </>
              )}
              {message && <div className="assignment-message">{message}</div>}
            </div>
            <div className="incident-modal-footer"><span>Officer location and eligibility require backend verification.</span><button className="outline-button" onClick={closeDetails}>Close</button></div>
          </section>
        </div>
      )}
    </section>
  )
}

export default AdminIncidents
