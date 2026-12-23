import { useMemo, useState } from 'react'
import './CitizenManagement.css'

const initialCitizens = [
  { id: 'CIV-1001', name: 'Aarav Sharma', email: 'aarav@example.com', phone: '9876543210', city: 'Aurangabad', joined: '12 Dec 2026', incidents: 3, status: 'Active' },
  { id: 'CIV-1002', name: 'Priya Patil', email: 'priya@example.com', phone: '9876543211', city: 'Pune', joined: '10 Dec 2026', incidents: 1, status: 'Active' },
  { id: 'CIV-1003', name: 'Rahul Deshmukh', email: 'rahul@example.com', phone: '9876543212', city: 'Mumbai', joined: '08 Dec 2026', incidents: 5, status: 'Suspended' },
  { id: 'CIV-1004', name: 'Sneha Joshi', email: 'sneha@example.com', phone: '9876543213', city: 'Nashik', joined: '05 Dec 2026', incidents: 2, status: 'Active' },
  { id: 'CIV-1005', name: 'Aditya Kulkarni', email: 'aditya@example.com', phone: '9876543214', city: 'Aurangabad', joined: '01 Dec 2026', incidents: 0, status: 'Active' },
  { id: 'CIV-1006', name: 'Neha More', email: 'neha@example.com', phone: '9876543215', city: 'Nagpur', joined: '28 Nov 2026', incidents: 4, status: 'Suspended' },
]

function CitizenManagement() {
  const [citizens, setCitizens] = useState(initialCitizens)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => citizens.filter(citizen => {
    const query = search.toLowerCase()
    const matchesSearch = [citizen.name, citizen.email, citizen.phone, citizen.id]
      .some(value => value.toLowerCase().includes(query))
    const matchesFilter = filter === 'All' || citizen.status === filter
    return matchesSearch && matchesFilter
  }), [citizens, search, filter])

  const activeCount = citizens.filter(c => c.status === 'Active').length
  const suspendedCount = citizens.filter(c => c.status === 'Suspended').length

  const toggleStatus = (citizen) => {
    const nextStatus = citizen.status === 'Active' ? 'Suspended' : 'Active'
    if (!window.confirm(`${nextStatus === 'Suspended' ? 'Suspend' : 'Reactivate'} ${citizen.name}'s demo account?`)) return

    setCitizens(current => current.map(c =>
      c.id === citizen.id ? { ...c, status: nextStatus } : c
    ))
    setSelected(current => current?.id === citizen.id ? { ...citizen, status: nextStatus } : current)
  }

  return (
    <div className="citizen-page">
      <div className="citizen-heading">
        <div>
          <div className="citizen-eyebrow">USER ADMINISTRATION</div>
          <h1>Citizen Management</h1>
          <p>View and manage registered citizen accounts.</p>
        </div>
        <span className="citizen-total">{citizens.length} Registered Citizens</span>
      </div>

      <div className="citizen-stats">
        <div className="citizen-stat">
          <span>Total Citizens</span>
          <strong>{citizens.length}</strong>
          <small>Registered accounts</small>
        </div>
        <div className="citizen-stat">
          <span>Active Accounts</span>
          <strong>{activeCount}</strong>
          <small>Currently active</small>
        </div>
        <div className="citizen-stat">
          <span>Suspended Accounts</span>
          <strong>{suspendedCount}</strong>
          <small>Access restricted in demo</small>
        </div>
      </div>

      <section className="citizen-panel">
        <div className="citizen-toolbar">
          <div>
            <h2>Registered Citizens</h2>
            <p>Search, review and manage citizen accounts.</p>
          </div>
          <input
            className="citizen-search"
            placeholder="Search name, email, mobile or ID..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </div>

        <div className="citizen-filters">
          {['All', 'Active', 'Suspended'].map(item => (
            <button
              key={item}
              className={filter === item ? 'citizen-filter selected' : 'citizen-filter'}
              onClick={() => setFilter(item)}
            >
              {item}
              {item === 'All' ? ` (${citizens.length})` : item === 'Active' ? ` (${activeCount})` : ` (${suspendedCount})`}
            </button>
          ))}
        </div>

        <div className="citizen-table-wrap">
          <table className="citizen-table">
            <thead>
              <tr>
                <th>Citizen</th>
                <th>Contact</th>
                <th>City</th>
                <th>Incidents</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(citizen => (
                <tr key={citizen.id}>
                  <td>
                    <button className="citizen-name" onClick={() => setSelected(citizen)}>
                      {citizen.name}
                    </button>
                    <small className="citizen-id">{citizen.id}</small>
                  </td>
                  <td>
                    <span>{citizen.email}</span>
                    <small className="citizen-id">{citizen.phone}</small>
                  </td>
                  <td>{citizen.city}</td>
                  <td>{citizen.incidents}</td>
                  <td>{citizen.joined}</td>
                  <td><span className={`citizen-status ${citizen.status.toLowerCase()}`}>{citizen.status}</span></td>
                  <td>
                    <button className="citizen-action" onClick={() => setSelected(citizen)}>View</button>
                    <button className="citizen-action" onClick={() => toggleStatus(citizen)}>
                      {citizen.status === 'Active' ? 'Suspend' : 'Reactivate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="citizen-empty">No citizens match your search.</div>}
        </div>
      </section>

      <div className="citizen-demo-note">
        Demo data only. Account status changes are local to this browser session and do not affect real accounts.
      </div>

      {selected && (
        <div className="citizen-modal-backdrop" onClick={() => setSelected(null)}>
          <section className="citizen-modal" onClick={event => event.stopPropagation()}>
            <button className="citizen-modal-close" onClick={() => setSelected(null)}>×</button>
            <div className="citizen-eyebrow">CITIZEN PROFILE</div>
            <h2>{selected.name}</h2>
            <p className="citizen-modal-id">{selected.id}</p>
            <div className="citizen-detail-grid">
              <div><small>Email</small><strong>{selected.email}</strong></div>
              <div><small>Mobile</small><strong>{selected.phone}</strong></div>
              <div><small>City</small><strong>{selected.city}</strong></div>
              <div><small>Registration date</small><strong>{selected.joined}</strong></div>
              <div><small>Incident reports</small><strong>{selected.incidents}</strong></div>
              <div><small>Account status</small><strong>{selected.status}</strong></div>
            </div>
            <button className="citizen-modal-action" onClick={() => toggleStatus(selected)}>
              {selected.status === 'Active' ? 'Suspend Account' : 'Reactivate Account'}
            </button>
          </section>
        </div>
      )}
    </div>
  )
}

export default CitizenManagement
