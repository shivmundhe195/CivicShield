import { useMemo, useState } from 'react'
import './PoliceVerification.css'

const initialOfficers = [
  { id: 1, name: 'Amit Sharma', badge: 'MH-1001', email: 'amit.sharma@police.demo', phone: '9876501001', station: 'City Police Station', designation: 'Inspector', date: '23 Dec 2026', status: 'Pending' },
  { id: 2, name: 'Rahul Patil', badge: 'MH-1002', email: 'rahul.patil@police.demo', phone: '9876501002', station: 'Central Police Station', designation: 'Sub Inspector', date: '22 Dec 2026', status: 'Pending' },
  { id: 3, name: 'Sneha Deshmukh', badge: 'MH-1003', email: 'sneha.d@police.demo', phone: '9876501003', station: 'City Police Station', designation: 'Assistant Sub Inspector', date: '21 Dec 2026', status: 'Verified' },
  { id: 4, name: 'Vikram Jadhav', badge: 'MH-1004', email: 'vikram.j@police.demo', phone: '9876501004', station: 'East Police Station', designation: 'Police Constable', date: '20 Dec 2026', status: 'Rejected' },
  { id: 5, name: 'Priya More', badge: 'MH-1005', email: 'priya.more@police.demo', phone: '9876501005', station: 'Central Police Station', designation: 'Police Constable', date: '23 Dec 2026', status: 'Pending' },
  { id: 6, name: 'Sanjay Kulkarni', badge: 'MH-1006', email: 'sanjay.k@police.demo', phone: '9876501006', station: 'West Police Station', designation: 'Head Constable', date: '19 Dec 2026', status: 'Verified' },
]

function PoliceVerification() {
  const [officers, setOfficers] = useState(initialOfficers)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [message, setMessage] = useState('')

  const counts = {
    total: officers.length,
    pending: officers.filter((item) => item.status === 'Pending').length,
    verified: officers.filter((item) => item.status === 'Verified').length,
    rejected: officers.filter((item) => item.status === 'Rejected').length,
  }

  const filtered = useMemo(() => officers.filter((officer) => {
    const text = `${officer.name} ${officer.badge} ${officer.email} ${officer.station}`.toLowerCase()
    return text.includes(search.toLowerCase()) && (filter === 'All' || officer.status === filter)
  }), [officers, search, filter])

  const updateStatus = (id, status) => {
    const officer = officers.find((item) => item.id === id)
    if (!officer || officer.status !== 'Pending') return

    setOfficers((current) => current.map((item) =>
      item.id === id ? { ...item, status } : item
    ))
    setSelected((current) => current?.id === id ? { ...current, status } : current)
    setMessage(`${officer.name} marked as ${status}. Demo status updated.`)
  }

  return (
    <section className="verification-page">
      <div className="verification-heading">
        <div>
          <div className="eyebrow">ACCOUNT ADMINISTRATION</div>
          <h1>Police Verification</h1>
          <p>Review police registrations and manage account verification status.</p>
        </div>
        <span className="verification-demo-label"><i></i> Demo records</span>
      </div>

      <div className="verification-stats">
        <article><span>Total Applications</span><strong>{counts.total}</strong><small>All registrations</small></article>
        <article><span>Pending Review</span><strong>{counts.pending}</strong><small>Awaiting admin action</small></article>
        <article><span>Verified Officers</span><strong>{counts.verified}</strong><small>Approved in demo</small></article>
        <article><span>Rejected</span><strong>{counts.rejected}</strong><small>Not approved</small></article>
      </div>

      <div className="verification-panel">
        <div className="verification-panel-heading">
          <div><h2>Police Registration Requests</h2><p>Review applicant information before changing their status.</p></div>
          <span>{filtered.length} records</span>
        </div>

        <div className="verification-toolbar">
          <div className="verification-search">
            <span>⌕</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, badge, email or station..." />
          </div>
          <select value={filter} onChange={(event) => setFilter(event.target.value)}>
            <option>All</option>
            <option>Pending</option>
            <option>Verified</option>
            <option>Rejected</option>
          </select>
        </div>

        <div className="verification-table-scroll">
          <table className="verification-table">
            <thead>
              <tr><th>OFFICER</th><th>BADGE NUMBER</th><th>POLICE STATION</th><th>DESIGNATION</th><th>STATUS</th><th>APPLICATION</th><th>ACTION</th></tr>
            </thead>
            <tbody>
              {filtered.map((officer) => (
                <tr key={officer.id}>
                  <td><strong>{officer.name}</strong><small>{officer.email}</small></td>
                  <td>{officer.badge}</td>
                  <td>{officer.station}</td>
                  <td>{officer.designation}</td>
                  <td><span className={`verification-status ${officer.status.toLowerCase()}`}>{officer.status}</span></td>
                  <td>{officer.date}</td>
                  <td><button className="verification-view-button" onClick={() => { setSelected(officer); setMessage('') }}>Review</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="verification-empty">No applications match your search.</div>}
        </div>
      </div>

      <div className="verification-disclaimer">
        Demo mode: these sample profiles are not real police records. Actual identity, badge and station verification must be completed through an authorized backend process.
      </div>

      {selected && (
        <div className="verification-backdrop" onClick={() => { setSelected(null); setMessage('') }}>
          <section className="verification-modal" role="dialog" aria-modal="true" aria-labelledby="verification-title" onClick={(event) => event.stopPropagation()}>
            <div className="verification-modal-heading">
              <div><div className="eyebrow">APPLICATION REVIEW</div><h2 id="verification-title">{selected.name}</h2><small>{selected.badge}</small></div>
              <button className="verification-close" onClick={() => { setSelected(null); setMessage('') }}>×</button>
            </div>

            <div className="verification-details">
              <div><span>Official Email</span><strong>{selected.email}</strong></div>
              <div><span>Phone Number</span><strong>{selected.phone}</strong></div>
              <div><span>Police Station</span><strong>{selected.station}</strong></div>
              <div><span>Designation</span><strong>{selected.designation}</strong></div>
              <div><span>Badge Number</span><strong>{selected.badge}</strong></div>
              <div><span>Application Date</span><strong>{selected.date}</strong></div>
            </div>

            <div className="verification-current-status">
              Current Status <span className={`verification-status ${selected.status.toLowerCase()}`}>{selected.status}</span>
            </div>

            {selected.status === 'Pending' ? (
              <div className="verification-actions">
                <p>Review the submitted details before taking an action.</p>
                <button className="verification-approve" onClick={() => updateStatus(selected.id, 'Verified')}>✓ Approve Officer</button>
                <button className="verification-reject" onClick={() => updateStatus(selected.id, 'Rejected')}>✕ Reject Application</button>
              </div>
            ) : (
              <div className="verification-locked">This application has already been reviewed in this demo session.</div>
            )}

            {message && <div className="verification-message">{message}</div>}
            <div className="verification-modal-footer"><span>Demo action only · No real account activation</span><button onClick={() => { setSelected(null); setMessage('') }}>Close</button></div>
          </section>
        </div>
      )}
    </section>
  )
}

export default PoliceVerification
