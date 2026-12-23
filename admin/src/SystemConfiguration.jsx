import { useState } from 'react'
import './SystemConfiguration.css'

const initialCategories = [
  { id: 1, name: 'Theft', priority: 'High', status: true },
  { id: 2, name: 'Harassment', priority: 'High', status: true },
  { id: 3, name: 'Road Accident', priority: 'Critical', status: true },
  { id: 4, name: 'Missing Person', priority: 'Critical', status: true },
  { id: 5, name: 'Lost & Found', priority: 'Low', status: true },
  { id: 6, name: 'Cyber Crime', priority: 'High', status: true },
  { id: 7, name: 'Domestic Violence', priority: 'Critical', status: true },
  { id: 8, name: 'Public Disturbance', priority: 'Medium', status: true },
]

function SystemConfiguration() {
  const [tab, setTab] = useState('Incident Categories')
  const [categories, setCategories] = useState(initialCategories)
  const [newCategory, setNewCategory] = useState('')
  const [newPriority, setNewPriority] = useState('Medium')
  const [editingCategory, setEditingCategory] = useState(null)

  const [initialRadius, setInitialRadius] = useState(10)
  const [expandedRadius, setExpandedRadius] = useState(25)
  const [escalationMinutes, setEscalationMinutes] = useState(5)

  const [priorities, setPriorities] = useState([
    { name: 'Critical', color: '#ef4444', description: 'Immediate emergency response required.' },
    { name: 'High', color: '#f97316', description: 'Urgent attention required.' },
    { name: 'Medium', color: '#eab308', description: 'Normal priority response.' },
    { name: 'Low', color: '#22c55e', description: 'Routine attention required.' },
  ])

  const [notificationSettings, setNotificationSettings] = useState({
    citizen: { email: true, push: true, sms: true },
    police: { email: true, push: true, sms: true },
    admin: { email: true, push: true, sms: false },
  })

  const [platform, setPlatform] = useState({
    name: 'CivicShield',
    email: 'support@civicshield.in',
    maintenance: false,
    registration: true,
  })

  const [saved, setSaved] = useState(false)

  const tabs = [
    'Incident Categories',
    'Priority Settings',
    'Smart Dispatch',
    'Escalation Timer',
    'Notifications',
    'Platform Settings',
  ]

  const addCategory = (event) => {
    event.preventDefault()
    if (!newCategory.trim()) return

    if (editingCategory !== null) {
      setCategories(current => current.map(item =>
        item.id === editingCategory
          ? { ...item, name: newCategory.trim(), priority: newPriority }
          : item
      ))
      setEditingCategory(null)
    } else {
      setCategories(current => [
        ...current,
        {
          id: Date.now(),
          name: newCategory.trim(),
          priority: newPriority,
          status: true,
        },
      ])
    }

    setNewCategory('')
    setNewPriority('Medium')
  }

  const editCategory = (category) => {
    setEditingCategory(category.id)
    setNewCategory(category.name)
    setNewPriority(category.priority)
  }

  const toggleCategory = (id) => {
    setCategories(current => current.map(item =>
      item.id === id ? { ...item, status: !item.status } : item
    ))
  }

  const updateNotification = (role, channel, value) => {
    setNotificationSettings(current => ({
      ...current,
      [role]: {
        ...current[role],
        [channel]: value,
      },
    }))
  }

  const saveConfiguration = () => {
    setSaved(true)
    window.setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="sc-page">
      <div className="sc-heading">
        <div>
          <div className="eyebrow">ADMINISTRATION</div>
          <h1>System Configuration</h1>
          <p>Manage CivicShield platform settings and operational rules.</p>
        </div>
        <button className="primary-button" onClick={saveConfiguration}>
          Save Configuration
        </button>
      </div>

      {saved && (
        <div className="sc-success">
          ✓ Configuration saved in the current demo session.
        </div>
      )}

      <div className="sc-tabs">
        {tabs.map(item => (
          <button
            key={item}
            className={tab === item ? 'sc-tab active' : 'sc-tab'}
            onClick={() => setTab(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {tab === 'Incident Categories' && (
        <section className="sc-panel">
          <div className="sc-panel-heading">
            <div>
              <h2>Incident Categories</h2>
              <p>Manage the categories citizens can select while reporting incidents.</p>
            </div>
            <span>{categories.filter(item => item.status).length} Active</span>
          </div>

          <form className="sc-add-form" onSubmit={addCategory}>
            <input
              required
              maxLength={60}
              placeholder="Enter category name"
              value={newCategory}
              onChange={event => setNewCategory(event.target.value)}
            />
            <select
              value={newPriority}
              onChange={event => setNewPriority(event.target.value)}
            >
              {priorities.map(item => (
                <option key={item.name}>{item.name}</option>
              ))}
            </select>
            <button className="primary-button" type="submit">
              {editingCategory !== null ? 'Update Category' : '+ Add Category'}
            </button>
            {editingCategory !== null && (
              <button
                type="button"
                className="sc-secondary"
                onClick={() => {
                  setEditingCategory(null)
                  setNewCategory('')
                  setNewPriority('Medium')
                }}
              >
                Cancel
              </button>
            )}
          </form>

          <div className="sc-table-wrap">
            <table className="sc-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Default Priority</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map(item => (
                  <tr key={item.id}>
                    <td><strong>{item.name}</strong></td>
                    <td>
                      <span className={`sc-priority ${item.priority.toLowerCase()}`}>
                        {item.priority}
                      </span>
                    </td>
                    <td>
                      <span className={`sc-status ${item.status ? 'active' : 'inactive'}`}>
                        {item.status ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <div className="sc-actions">
                        <button onClick={() => editCategory(item)}>Edit</button>
                        <button onClick={() => toggleCategory(item.id)}>
                          {item.status ? 'Deactivate' : 'Activate'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === 'Priority Settings' && (
        <section className="sc-panel">
          <div className="sc-panel-heading">
            <div>
              <h2>Priority Configuration</h2>
              <p>Review the four incident priority levels and their descriptions.</p>
            </div>
          </div>

          <div className="sc-priority-grid">
            {priorities.map((item, index) => (
              <div className="sc-priority-card" key={item.name}>
                <span className="sc-priority-dot" style={{ background: item.color }} />
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <label>
                  Description
                  <input
                    value={item.description}
                    onChange={event => setPriorities(current =>
                      current.map((priority, i) =>
                        i === index
                          ? { ...priority, description: event.target.value }
                          : priority
                      )
                    )}
                  />
                </label>
              </div>
            ))}
          </div>

          <div className="sc-info">
            Priority colors and levels are demo configuration. Incident severity should also be validated by authorized backend logic.
          </div>
        </section>
      )}

      {tab === 'Smart Dispatch' && (
        <section className="sc-panel">
          <div className="sc-panel-heading">
            <div>
              <h2>Smart Automatic Dispatch</h2>
              <p>Configure the search radius used for nearby officer discovery.</p>
            </div>
            <span className="sc-status active">Enabled · Demo</span>
          </div>

          <div className="sc-dispatch-grid">
            <div className="sc-config-card">
              <div className="sc-config-icon">◎</div>
              <h3>Initial Search Radius</h3>
              <p>All eligible nearby verified officers receive an initial incident notification.</p>
              <div className="sc-number-control">
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={initialRadius}
                  onChange={event => setInitialRadius(Number(event.target.value))}
                />
                <strong>KM</strong>
              </div>
              <small>Default: 10 KM</small>
            </div>

            <div className="sc-config-card">
              <div className="sc-config-icon">↗</div>
              <h3>Expanded Search Radius</h3>
              <p>Search additional eligible officers after the initial escalation period.</p>
              <div className="sc-number-control">
                <input
                  type="number"
                  min={initialRadius + 1}
                  max="200"
                  value={expandedRadius}
                  onChange={event => setExpandedRadius(Number(event.target.value))}
                />
                <strong>KM</strong>
              </div>
              <small>Default: 25 KM</small>
            </div>
          </div>

          <div className="sc-info">
            <strong>Dispatch rule:</strong> Notify eligible officers within the initial radius simultaneously. The first successful acceptance receives the single primary assignment. At escalation, notify only newly eligible officers in the expanded radius.
          </div>
        </section>
      )}

      {tab === 'Escalation Timer' && (
        <section className="sc-panel">
          <div className="sc-panel-heading">
            <div>
              <h2>Automatic Escalation Timer</h2>
              <p>Set the time before an unassigned incident is escalated to Admin.</p>
            </div>
          </div>

          <div className="sc-timer-card">
            <div className="sc-config-icon">◷</div>
            <h3>Unassigned Incident Escalation</h3>
            <p>After this duration, notify Admin and initiate expanded-radius officer discovery.</p>
            <div className="sc-number-control">
              <input
                type="number"
                min="1"
                max="60"
                value={escalationMinutes}
                onChange={event => setEscalationMinutes(Number(event.target.value))}
              />
              <strong>Minutes</strong>
            </div>
            <small>Default: 5 minutes</small>
          </div>

          <div className="sc-info">
            Critical SOS incidents should trigger immediate Admin visibility rather than waiting for this standard timer.
          </div>
        </section>
      )}

      {tab === 'Notifications' && (
        <section className="sc-panel">
          <div className="sc-panel-heading">
            <div>
              <h2>Notification Preferences</h2>
              <p>Configure demo notification channels for each user group.</p>
            </div>
          </div>

          <div className="sc-table-wrap">
            <table className="sc-table">
              <thead>
                <tr>
                  <th>Audience</th>
                  <th>Email</th>
                  <th>Push</th>
                  <th>SMS</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(notificationSettings).map(([role, settings]) => (
                  <tr key={role}>
                    <td><strong>{role.charAt(0).toUpperCase() + role.slice(1)}</strong></td>
                    {['email', 'push', 'sms'].map(channel => (
                      <td key={channel}>
                        <input
                          className="sc-switch"
                          type="checkbox"
                          checked={settings[channel]}
                          onChange={event =>
                            updateNotification(role, channel, event.target.checked)
                          }
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="sc-info">
            Actual delivery requires configured email, SMS and push notification providers in the backend.
          </div>
        </section>
      )}

      {tab === 'Platform Settings' && (
        <section className="sc-panel">
          <div className="sc-panel-heading">
            <div>
              <h2>General Platform Settings</h2>
              <p>Configure basic application preferences.</p>
            </div>
          </div>

          <div className="sc-platform-form">
            <label>
              Application Name
              <input
                value={platform.name}
                onChange={event => setPlatform({ ...platform, name: event.target.value })}
              />
            </label>

            <label>
              Support Email
              <input
                type="email"
                value={platform.email}
                onChange={event => setPlatform({ ...platform, email: event.target.value })}
              />
            </label>

            <div className="sc-toggle-row">
              <div>
                <strong>Citizen Registration</strong>
                <p>Allow new citizens to register on the platform.</p>
              </div>
              <input
                className="sc-switch"
                type="checkbox"
                checked={platform.registration}
                onChange={event => setPlatform({ ...platform, registration: event.target.checked })}
              />
            </div>

            <div className="sc-toggle-row">
              <div>
                <strong>Maintenance Mode</strong>
                <p>Demo setting for planned platform maintenance.</p>
              </div>
              <input
                className="sc-switch"
                type="checkbox"
                checked={platform.maintenance}
                onChange={event => setPlatform({ ...platform, maintenance: event.target.checked })}
              />
            </div>
          </div>
        </section>
      )}

      <div className="sc-footer">
        Configuration changes currently remain in browser memory and are not yet persisted to the database.
      </div>
    </div>
  )
}

export default SystemConfiguration
