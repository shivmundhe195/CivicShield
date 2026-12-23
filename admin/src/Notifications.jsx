import { useMemo, useState } from 'react'
import './Notifications.css'

const initialNotifications = [
  { id: 'NT-001', title: 'Critical incident awaiting assignment', message: 'A road accident has been reported near Central Market. The incident requires immediate officer assignment.', audience: 'Police', category: 'Incident', priority: 'Critical', date: '23 Dec 2026', time: '10:35 AM', read: false, recipient: 'All nearby eligible officers' },
  { id: 'NT-002', title: 'New police registration request', message: 'A new police officer registration is awaiting administrator verification.', audience: 'Admin', category: 'Verification', priority: 'High', date: '23 Dec 2026', time: '10:20 AM', read: false, recipient: 'System Administrator' },
  { id: 'NT-003', title: 'Incident report successfully submitted', message: 'Your incident report CS-2026-104 has been submitted successfully.', audience: 'Citizen', category: 'Incident', priority: 'Medium', date: '23 Dec 2026', time: '09:55 AM', read: true, recipient: 'Aarav Sharma' },
  { id: 'NT-004', title: 'Emergency SOS alert received', message: 'An emergency SOS alert requires administrator attention.', audience: 'Admin', category: 'SOS', priority: 'Critical', date: '23 Dec 2026', time: '09:40 AM', read: false, recipient: 'System Administrator' },
  { id: 'NT-005', title: 'Officer assignment confirmed', message: 'Officer Rahul Patil has accepted the incident assignment.', audience: 'Citizen', category: 'Assignment', priority: 'High', date: '22 Dec 2026', time: '06:15 PM', read: true, recipient: 'Sneha Patil' },
  { id: 'NT-006', title: 'Availability status reminder', message: 'Please update your availability status before starting your duty.', audience: 'Police', category: 'System', priority: 'Low', date: '22 Dec 2026', time: '05:30 PM', read: true, recipient: 'Police Officers' },
  { id: 'NT-007', title: 'Police profile approved', message: 'Your police officer profile has been approved by the administrator.', audience: 'Police', category: 'Verification', priority: 'Medium', date: '22 Dec 2026', time: '03:10 PM', read: false, recipient: 'Rahul Patil' },
  { id: 'NT-008', title: 'Incident status updated', message: 'Your reported incident status has changed to In Progress.', audience: 'Citizen', category: 'Incident', priority: 'Medium', date: '21 Dec 2026', time: '11:25 AM', read: true, recipient: 'Meera Joshi' },
]

function Notifications() {
  const [items, setItems] = useState(initialNotifications)
  const [search, setSearch] = useState('')
  const [audience, setAudience] = useState('All')
  const [priority, setPriority] = useState('All')
  const [readFilter, setReadFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({ title: '', message: '', audience: 'Citizen', category: 'General', priority: 'Medium', recipient: 'All recipients' })

  const unread = items.filter((item) => !item.read).length
  const critical = items.filter((item) => item.priority === 'Critical').length
  const today = items.filter((item) => item.date === '23 Dec 2026').length

  const filtered = useMemo(() => items.filter((item) => {
    const query = search.toLowerCase()
    const matchesSearch = `${item.id} ${item.title} ${item.message} ${item.recipient} ${item.category}`.toLowerCase().includes(query)
    const matchesAudience = audience === 'All' || item.audience === audience
    const matchesPriority = priority === 'All' || item.priority === priority
    const matchesRead = readFilter === 'All' || (readFilter === 'Unread' ? !item.read : item.read)
    return matchesSearch && matchesAudience && matchesPriority && matchesRead
  }), [items, search, audience, priority, readFilter])

  const markRead = (id) => {
    setItems((current) => current.map((item) => item.id === id ? { ...item, read: true } : item))
    setSelected((current) => current?.id === id ? { ...current, read: true } : current)
  }

  const markAllRead = () => {
    setItems((current) => current.map((item) => ({ ...item, read: true })))
  }

  const createNotification = (event) => {
    event.preventDefault()
    if (!form.title.trim() || !form.message.trim()) return

    const next = {
      ...form,
      id: `NT-${String(Date.now()).slice(-6)}`,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      read: false,
    }

    setItems((current) => [next, ...current])
    setShowCreate(false)
    setForm({ title: '', message: '', audience: 'Citizen', category: 'General', priority: 'Medium', recipient: 'All recipients' })
  }

  return (
    <div className="nt-page">
      <div className="nt-header">
        <div>
          <div className="eyebrow">COMMUNICATION CENTER</div>
          <h1>Notification Management</h1>
          <p>Monitor, review and manage platform notifications.</p>
        </div>
        <button className="primary-button" onClick={() => setShowCreate(true)}>＋ Create Notification</button>
      </div>

      <div className="nt-stats">
        <div className="nt-stat"><span>Total Notifications</span><strong>{items.length}</strong><small>All recorded notifications</small></div>
        <div className="nt-stat"><span>Unread Notifications</span><strong>{unread}</strong><small>Awaiting attention</small></div>
        <div className="nt-stat"><span>Critical Notifications</span><strong>{critical}</strong><small>High-priority alerts</small></div>
        <div className="nt-stat"><span>Today's Notifications</span><strong>{today}</strong><small>Created today in demo data</small></div>
      </div>

      <section className="nt-panel">
        <div className="nt-heading">
          <div><h2>Notification History</h2><p>Review notifications sent across Citizen, Police and Admin modules.</p></div>
          <button className="nt-mark-all" onClick={markAllRead} disabled={unread === 0}>✓ Mark all as read</button>
        </div>

        <div className="nt-filters">
          <input placeholder="Search notifications..." value={search} onChange={(event) => setSearch(event.target.value)} />
          <select value={audience} onChange={(event) => setAudience(event.target.value)}>
            <option value="All">All Audiences</option><option>Citizen</option><option>Police</option><option>Admin</option>
          </select>
          <select value={priority} onChange={(event) => setPriority(event.target.value)}>
            <option value="All">All Priorities</option><option>Critical</option><option>High</option><option>Medium</option><option>Low</option>
          </select>
          <select value={readFilter} onChange={(event) => setReadFilter(event.target.value)}>
            <option value="All">All Read Status</option><option>Unread</option><option>Read</option>
          </select>
        </div>

        <div className="nt-list">
          {filtered.map((item) => (
            <article key={item.id} className={`nt-item ${item.read ? '' : 'nt-unread'}`}>
              <span className={`nt-icon ${item.priority.toLowerCase()}`}>{item.category === 'SOS' ? '🚨' : item.category === 'Verification' ? '✓' : item.audience === 'Citizen' ? '♙' : item.audience === 'Police' ? '♜' : '◈'}</span>
              <div className="nt-item-content">
                <div className="nt-item-top"><h3>{item.title}</h3><span className={`nt-priority ${item.priority.toLowerCase()}`}>{item.priority}</span></div>
                <p>{item.message}</p>
                <div className="nt-meta"><span>{item.id}</span><span>{item.audience}</span><span>{item.category}</span><span>{item.date} · {item.time}</span></div>
              </div>
              <div className="nt-item-actions">
                {!item.read && <span className="nt-unread-dot">Unread</span>}
                <button onClick={() => setSelected(item)}>Details</button>
                {!item.read && <button onClick={() => markRead(item.id)}>Mark read</button>}
              </div>
            </article>
          ))}
          {filtered.length === 0 && <div className="nt-empty">No notifications match your filters.</div>}
        </div>
        <div className="nt-footer">Showing {filtered.length} of {items.length} notifications · Demo data only</div>
      </section>

      {selected && (
        <div className="nt-backdrop" onClick={() => setSelected(null)}>
          <section className="nt-modal" onClick={(event) => event.stopPropagation()}>
            <div className="nt-modal-heading"><div><div className="eyebrow">NOTIFICATION DETAILS</div><h2>{selected.title}</h2></div><button onClick={() => setSelected(null)}>✕</button></div>
            <p className="nt-modal-message">{selected.message}</p>
            <div className="nt-detail-grid">
              <div><small>Notification ID</small><strong>{selected.id}</strong></div>
              <div><small>Recipient</small><strong>{selected.recipient}</strong></div>
              <div><small>Audience</small><strong>{selected.audience}</strong></div>
              <div><small>Category</small><strong>{selected.category}</strong></div>
              <div><small>Priority</small><strong>{selected.priority}</strong></div>
              <div><small>Status</small><strong>{selected.read ? 'Read' : 'Unread'}</strong></div>
              <div><small>Date and Time</small><strong>{selected.date} · {selected.time}</strong></div>
            </div>
            <div className="nt-modal-actions"><button className="nt-secondary" onClick={() => setSelected(null)}>Close</button>{!selected.read && <button className="primary-button" onClick={() => markRead(selected.id)}>Mark as Read</button>}</div>
          </section>
        </div>
      )}

      {showCreate && (
        <div className="nt-backdrop" onClick={() => setShowCreate(false)}>
          <form className="nt-modal nt-create-modal" onSubmit={createNotification} onClick={(event) => event.stopPropagation()}>
            <div className="nt-modal-heading"><div><div className="eyebrow">NEW MESSAGE</div><h2>Create Notification</h2></div><button type="button" onClick={() => setShowCreate(false)}>✕</button></div>
            <label>Notification Title<input required maxLength="100" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="Enter notification title" /></label>
            <label>Message<textarea required rows="4" maxLength="500" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Write notification message..." /></label>
            <div className="nt-form-grid">
              <label>Audience<select value={form.audience} onChange={(event) => setForm({ ...form, audience: event.target.value })}><option>Citizen</option><option>Police</option><option>Admin</option></select></label>
              <label>Category<select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}><option>General</option><option>Incident</option><option>SOS</option><option>Verification</option><option>Assignment</option><option>System</option></select></label>
              <label>Priority<select value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}><option>Critical</option><option>High</option><option>Medium</option><option>Low</option></select></label>
              <label>Recipient<input value={form.recipient} onChange={(event) => setForm({ ...form, recipient: event.target.value })} /></label>
            </div>
            <div className="nt-modal-actions"><button type="button" className="nt-secondary" onClick={() => setShowCreate(false)}>Cancel</button><button type="submit" className="primary-button">Create Notification</button></div>
          </form>
        </div>
      )}
      <div className="nt-demo-note">Demo environment: notifications are stored in temporary browser state. Real delivery, permissions, read receipts and history require backend integration.</div>
    </div>
  )
}

export default Notifications
