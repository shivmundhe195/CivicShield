import { useMemo, useState } from 'react'
import './EmergencyContacts.css'

const initialContacts = [
  { id: 'EC-001', citizen: 'Aarav Sharma', citizenId: 'CIT-1001', name: 'Priya Sharma', phone: '9876543210', relationship: 'Mother', verified: true, active: true, primary: true, added: '12 Dec 2026', address: 'CIDCO, Aurangabad' },
  { id: 'EC-002', citizen: 'Aarav Sharma', citizenId: 'CIT-1001', name: 'Rahul Sharma', phone: '9876501234', relationship: 'Brother', verified: true, active: true, primary: false, added: '12 Dec 2026', address: 'CIDCO, Aurangabad' },
  { id: 'EC-003', citizen: 'Sneha Patil', citizenId: 'CIT-1002', name: 'Sunita Patil', phone: '9823456781', relationship: 'Mother', verified: true, active: true, primary: true, added: '10 Dec 2026', address: 'Osmanpura, Aurangabad' },
  { id: 'EC-004', citizen: 'Sneha Patil', citizenId: 'CIT-1002', name: 'Amit Patil', phone: '9823412345', relationship: 'Father', verified: false, active: true, primary: false, added: '10 Dec 2026', address: 'Osmanpura, Aurangabad' },
  { id: 'EC-005', citizen: 'Rohan Deshmukh', citizenId: 'CIT-1003', name: 'Neha Deshmukh', phone: '9765432109', relationship: 'Spouse', verified: true, active: true, primary: true, added: '08 Dec 2026', address: 'Garkheda, Aurangabad' },
  { id: 'EC-006', citizen: 'Meera Joshi', citizenId: 'CIT-1004', name: 'Vijay Joshi', phone: '9890123456', relationship: 'Father', verified: false, active: false, primary: true, added: '05 Dec 2026', address: 'Jalna Road, Aurangabad' },
  { id: 'EC-007', citizen: 'Meera Joshi', citizenId: 'CIT-1004', name: 'Kavita Joshi', phone: '9890198765', relationship: 'Mother', verified: true, active: true, primary: false, added: '05 Dec 2026', address: 'Jalna Road, Aurangabad' },
  { id: 'EC-008', citizen: 'Kabir Khan', citizenId: 'CIT-1005', name: 'Sameer Khan', phone: '9812345670', relationship: 'Friend', verified: true, active: true, primary: true, added: '02 Dec 2026', address: 'Begumpura, Aurangabad' },
]

function EmergencyContacts() {
  const [contacts, setContacts] = useState(initialContacts)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [verification, setVerification] = useState('All')
  const [relationship, setRelationship] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => contacts.filter((contact) => {
    const query = search.toLowerCase()
    const matchesSearch = `${contact.id} ${contact.citizen} ${contact.citizenId} ${contact.name} ${contact.phone}`.toLowerCase().includes(query)
    const matchesStatus = status === 'All' || (status === 'Active' ? contact.active : !contact.active)
    const matchesVerification = verification === 'All' || (verification === 'Verified' ? contact.verified : !contact.verified)
    const matchesRelationship = relationship === 'All' || contact.relationship === relationship
    return matchesSearch && matchesStatus && matchesVerification && matchesRelationship
  }), [contacts, search, status, verification, relationship])

  const activeCount = contacts.filter((item) => item.active).length
  const verifiedCount = contacts.filter((item) => item.verified).length
  const citizenCount = new Set(contacts.map((item) => item.citizenId)).size
  const unverifiedCount = contacts.filter((item) => !item.verified).length

  const toggleStatus = (id) => {
    setContacts((current) => current.map((item) =>
      item.id === id ? { ...item, active: !item.active } : item
    ))
    setSelected((current) => current?.id === id ? { ...current, active: !current.active } : current)
  }

  return (
    <div className="ec-page">
      <div className="ec-header">
        <div>
          <div className="eyebrow">CITIZEN SAFETY MANAGEMENT</div>
          <h1>Emergency Contacts</h1>
          <p>Monitor and manage emergency contacts registered by citizens.</p>
        </div>
        <div className="ec-demo-badge">DEMO DATA</div>
      </div>

      <div className="ec-stats">
        <div className="ec-stat"><span>Total Contacts</span><strong>{contacts.length}</strong><small>Registered contacts</small></div>
        <div className="ec-stat"><span>Active Contacts</span><strong>{activeCount}</strong><small>Currently active</small></div>
        <div className="ec-stat"><span>Verified Contacts</span><strong>{verifiedCount}</strong><small>Verification completed</small></div>
        <div className="ec-stat"><span>Pending Verification</span><strong>{unverifiedCount}</strong><small>Require attention</small></div>
      </div>

      <div className="ec-summary">
        <div><span className="ec-summary-icon">♙</span><div><strong>{citizenCount} Citizens</strong><small>Have registered emergency contacts</small></div></div>
        <div><span className="ec-summary-icon">✓</span><div><strong>Maximum 5 contacts</strong><small>Registration limit per citizen</small></div></div>
      </div>

      <section className="ec-panel">
        <div className="ec-panel-heading">
          <div><h2>Registered Contacts</h2><p>Search and review citizen emergency contact records.</p></div>
          <span className="ec-result-count">{filtered.length} records</span>
        </div>

        <div className="ec-filters">
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search citizen, contact, phone or ID..." />
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="All">All Statuses</option><option>Active</option><option>Inactive</option>
          </select>
          <select value={verification} onChange={(event) => setVerification(event.target.value)}>
            <option value="All">All Verification</option><option>Verified</option><option>Unverified</option>
          </select>
          <select value={relationship} onChange={(event) => setRelationship(event.target.value)}>
            <option value="All">All Relationships</option>
            <option>Mother</option><option>Father</option><option>Brother</option><option>Sister</option><option>Spouse</option><option>Friend</option><option>Other</option>
          </select>
        </div>

        <div className="ec-table-wrap">
          <table className="ec-table">
            <thead>
              <tr><th>CONTACT</th><th>CITIZEN</th><th>RELATIONSHIP</th><th>PHONE</th><th>VERIFICATION</th><th>STATUS</th><th>ACTION</th></tr>
            </thead>
            <tbody>
              {filtered.map((contact) => (
                <tr key={contact.id}>
                  <td><div className="ec-person"><span className="ec-avatar">{contact.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</span><div><strong>{contact.name}</strong><small>{contact.id}{contact.primary ? ' · Primary' : ''}</small></div></div></td>
                  <td><strong>{contact.citizen}</strong><small className="ec-subtext">{contact.citizenId}</small></td>
                  <td>{contact.relationship}</td>
                  <td>{contact.phone}</td>
                  <td><span className={`ec-pill ${contact.verified ? 'verified' : 'unverified'}`}>{contact.verified ? '✓ Verified' : 'Pending'}</span></td>
                  <td><span className={`ec-pill ${contact.active ? 'active' : 'inactive'}`}>{contact.active ? 'Active' : 'Inactive'}</span></td>
                  <td><button className="ec-view-button" onClick={() => setSelected(contact)}>View details</button></td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan="7" className="ec-empty">No emergency contacts match your filters.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <div className="ec-note">Demo environment: changes are stored only in the current browser session. Real contact verification, activation and citizen data will be controlled by the backend.</div>

      {selected && (
        <div className="ec-modal-backdrop" onClick={() => setSelected(null)}>
          <section className="ec-modal" onClick={(event) => event.stopPropagation()}>
            <div className="ec-modal-heading"><div><div className="eyebrow">CONTACT INFORMATION</div><h2>Emergency Contact Details</h2></div><button onClick={() => setSelected(null)}>✕</button></div>
            <div className="ec-modal-person"><span className="ec-avatar large">{selected.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</span><div><h3>{selected.name}</h3><p>{selected.relationship} of {selected.citizen}</p></div></div>
            <div className="ec-detail-grid">
              <div><small>Contact ID</small><strong>{selected.id}</strong></div>
              <div><small>Citizen ID</small><strong>{selected.citizenId}</strong></div>
              <div><small>Phone Number</small><strong>{selected.phone}</strong></div>
              <div><small>Relationship</small><strong>{selected.relationship}</strong></div>
              <div><small>Verification</small><strong>{selected.verified ? 'Verified' : 'Unverified'}</strong></div>
              <div><small>Added On</small><strong>{selected.added}</strong></div>
              <div className="ec-full"><small>Citizen Address</small><strong>{selected.address}</strong></div>
            </div>
            <div className="ec-modal-actions">
              <button className="ec-secondary-button" onClick={() => setSelected(null)}>Close</button>
              <button className={selected.active ? 'ec-danger-button' : 'ec-primary-button'} onClick={() => toggleStatus(selected.id)}>{selected.active ? 'Deactivate Contact' : 'Activate Contact'}</button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

export default EmergencyContacts
