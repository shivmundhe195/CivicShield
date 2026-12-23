import { useMemo, useState } from 'react'
import './RoleManagement.css'

const modules = ['Overview', 'Incidents', 'Citizens', 'Police Verification', 'Police Stations', 'Emergency SOS', 'Emergency Contacts', 'Dispatch Monitoring', 'Analytics', 'Audit Logs', 'Notifications', 'Admin Settings']
const actions = ['View', 'Create', 'Edit', 'Delete', 'Approve', 'Assign']

const initialRoles = [
  { id: 'ROLE-001', name: 'Super Admin', description: 'Full administrative access to all platform modules.', users: 1, status: 'Active', system: true, permissions: modules.map((module) => ({ module, actions: [...actions] })) },
  { id: 'ROLE-002', name: 'Admin', description: 'Manage platform operations, users and incident workflows.', users: 3, status: 'Active', system: true, permissions: modules.map((module) => ({ module, actions: ['View', 'Create', 'Edit', 'Approve', 'Assign'] })) },
  { id: 'ROLE-003', name: 'Senior Officer', description: 'Supervise police operations and incident assignments.', users: 5, status: 'Active', system: true, permissions: modules.filter((module) => ['Overview', 'Incidents', 'Police Stations', 'Emergency SOS', 'Dispatch Monitoring', 'Analytics', 'Notifications'].includes(module)).map((module) => ({ module, actions: ['View', 'Edit', 'Assign'] })) },
  { id: 'ROLE-004', name: 'Police Officer', description: 'Handle assigned incidents and update response status.', users: 24, status: 'Active', system: true, permissions: modules.filter((module) => ['Overview', 'Incidents', 'Emergency SOS', 'Notifications'].includes(module)).map((module) => ({ module, actions: ['View', 'Edit'] })) },
  { id: 'ROLE-005', name: 'Citizen', description: 'Submit incidents and view personal safety information.', users: 1250, status: 'Active', system: true, permissions: modules.filter((module) => ['Overview', 'Incidents', 'Emergency Contacts', 'Notifications'].includes(module)).map((module) => ({ module, actions: ['View', 'Create'] })) },
]

function RoleManagement() {
  const [roles, setRoles] = useState(initialRoles)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [editing, setEditing] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ name: '', description: '', permissions: [] })

  const filtered = useMemo(() => roles.filter((role) => {
    const matchesSearch = `${role.name} ${role.description} ${role.id}`.toLowerCase().includes(search.toLowerCase())
    return matchesSearch && (statusFilter === 'All' || role.status === statusFilter)
  }), [roles, search, statusFilter])

  const activeCount = roles.filter((role) => role.status === 'Active').length
  const assignedUsers = roles.reduce((total, role) => total + role.users, 0)
  const customCount = roles.filter((role) => !role.system).length

  const openCreate = () => {
    setModalOpen(true)
    setForm({ name: '', description: '', permissions: [] })
    setEditing(false)
    setSelected(null)
  }

  const openEdit = (role) => {
    setModalOpen(true)
    setForm({ name: role.name, description: role.description, permissions: role.permissions.map((permission) => ({ module: permission.module, actions: [...permission.actions] })) })
    setSelected(role)
    setEditing(true)
  }

  const togglePermission = (module, action) => {
    setForm((current) => {
      const existing = current.permissions.find((permission) => permission.module === module)
      if (!existing) return { ...current, permissions: [...current.permissions, { module, actions: [action] }] }
      const nextActions = existing.actions.includes(action) ? existing.actions.filter((item) => item !== action) : [...existing.actions, action]
      const permissions = nextActions.length
        ? current.permissions.map((permission) => permission.module === module ? { ...permission, actions: nextActions } : permission)
        : current.permissions.filter((permission) => permission.module !== module)
      return { ...current, permissions }
    })
  }

  const saveRole = (event) => {
    event.preventDefault()
    if (!form.name.trim()) return
    if (editing && selected) {
      setRoles((current) => current.map((role) => role.id === selected.id ? { ...role, name: form.name.trim(), description: form.description.trim(), permissions: form.permissions } : role))
    } else {
      setRoles((current) => [...current, { id: `ROLE-${String(Date.now()).slice(-6)}`, name: form.name.trim(), description: form.description.trim(), users: 0, status: 'Active', system: false, permissions: form.permissions }])
    }
    setSelected(null)
    setEditing(false)
    setModalOpen(false)
    setForm({ name: '', description: '', permissions: [] })
  }

  const toggleRoleStatus = (id) => {
    setRoles((current) => current.map((role) => role.id === id && !role.system ? { ...role, status: role.status === 'Active' ? 'Inactive' : 'Active' } : role))
    setSelected((current) => current?.id === id && !current.system ? { ...current, status: current.status === 'Active' ? 'Inactive' : 'Active' } : current)
  }

  const permissionCount = (role) => role.permissions.reduce((total, permission) => total + permission.actions.length, 0)

  return (
    <div className="rm-page">
      <div className="rm-header">
        <div><div className="eyebrow">ACCESS CONTROL CENTER</div><h1>Role & Permission Management</h1><p>Define platform roles and manage module-level permissions.</p></div>
        <button className="primary-button" onClick={openCreate}>＋ Create Custom Role</button>
      </div>

      <div className="rm-stats">
        <div><span>Total Roles</span><strong>{roles.length}</strong><small>Configured platform roles</small></div>
        <div><span>Active Roles</span><strong>{activeCount}</strong><small>Currently enabled</small></div>
        <div><span>Assigned Users</span><strong>{assignedUsers.toLocaleString()}</strong><small>Demo role assignments</small></div>
        <div><span>Custom Roles</span><strong>{customCount}</strong><small>Administrator-created roles</small></div>
      </div>

      <section className="rm-panel">
        <div className="rm-panel-heading"><div><h2>Platform Roles</h2><p>Review role assignments, access and permissions.</p></div><span>{filtered.length} roles</span></div>
        <div className="rm-filters">
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search roles..." />
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option value="All">All Statuses</option><option>Active</option><option>Inactive</option></select>
        </div>
        <div className="rm-role-grid">
          {filtered.map((role) => (
            <article className="rm-role-card" key={role.id}>
              <div className="rm-role-top"><span className="rm-role-icon">{role.name === 'Super Admin' ? '♛' : role.name === 'Admin' ? '⚙' : role.name === 'Citizen' ? '♙' : '♜'}</span><span className={`rm-status ${role.status.toLowerCase()}`}>{role.status}</span></div>
              <h3>{role.name}</h3><p>{role.description}</p>
              <div className="rm-role-metrics"><div><strong>{role.users.toLocaleString()}</strong><small>Assigned users</small></div><div><strong>{permissionCount(role)}</strong><small>Permissions</small></div><div><strong>{role.permissions.length}</strong><small>Modules</small></div></div>
              <div className="rm-card-actions"><button onClick={() => setSelected(role)}>View details</button><button onClick={() => openEdit(role)}>Edit permissions</button></div>
              {role.system && <div className="rm-system-label">SYSTEM ROLE</div>}
            </article>
          ))}
          {filtered.length === 0 && <div className="rm-empty">No roles match your search.</div>}
        </div>
      </section>

      {selected && !editing && (
        <div className="rm-backdrop" onClick={() => setSelected(null)}>
          <section className="rm-modal" onClick={(event) => event.stopPropagation()}>
            <div className="rm-modal-heading"><div><div className="eyebrow">ROLE INFORMATION</div><h2>{selected.name}</h2></div><button onClick={() => setSelected(null)}>✕</button></div>
            <p className="rm-description">{selected.description}</p>
            <div className="rm-detail-stats"><div><small>Role ID</small><strong>{selected.id}</strong></div><div><small>Assigned Users</small><strong>{selected.users}</strong></div><div><small>Status</small><strong>{selected.status}</strong></div><div><small>Permission Count</small><strong>{permissionCount(selected)}</strong></div></div>
            <h3 className="rm-permission-title">Assigned Module Permissions</h3>
            <div className="rm-permission-list">{selected.permissions.length ? selected.permissions.map((permission) => <div key={permission.module}><strong>{permission.module}</strong><span>{permission.actions.join(' · ')}</span></div>) : <p>No permissions assigned.</p>}</div>
            <div className="rm-modal-actions"><button className="rm-secondary" onClick={() => setSelected(null)}>Close</button>{!selected.system && <button className="rm-danger" onClick={() => toggleRoleStatus(selected.id)}>{selected.status === 'Active' ? 'Deactivate Role' : 'Activate Role'}</button>}<button className="primary-button" onClick={() => openEdit(selected)}>Edit Role</button></div>
          </section>
        </div>
      )}

      {modalOpen && (
        <div className="rm-backdrop" onClick={() => { setEditing(false); setSelected(null); setModalOpen(false) }}>
          <form className="rm-modal rm-edit-modal" onSubmit={saveRole} onClick={(event) => event.stopPropagation()}>
            <div className="rm-modal-heading"><div><div className="eyebrow">ACCESS CONFIGURATION</div><h2>{editing ? 'Edit Role Permissions' : 'Create Custom Role'}</h2></div><button type="button" onClick={() => { setEditing(false); setSelected(null); setModalOpen(false) }}>✕</button></div>
            <label>Role Name<input required maxLength="60" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Enter role name" /></label>
            <label>Description<textarea rows="2" maxLength="200" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Describe role responsibilities" /></label>
            <h3 className="rm-permission-title">Module Permissions</h3>
            <div className="rm-permission-editor">
              <div className="rm-permission-row rm-permission-header"><strong>Module</strong>{actions.map((action) => <strong key={action}>{action}</strong>)}</div>
              {modules.map((module) => {
                const permission = form.permissions.find((item) => item.module === module)
                return <div className="rm-permission-row" key={module}><span>{module}</span>{actions.map((action) => <label key={action} className="rm-checkbox"><input type="checkbox" checked={permission?.actions.includes(action) || false} onChange={() => togglePermission(module, action)} /><span /></label>)}</div>
              })}
            </div>
            <div className="rm-modal-actions"><button type="button" className="rm-secondary" onClick={() => { setEditing(false); setSelected(null); setModalOpen(false) }}>Cancel</button><button type="submit" className="primary-button">{editing ? 'Save Changes' : 'Create Role'}</button></div>
          </form>
        </div>
      )}

      <div className="rm-note">Demo access-control interface. Actual authentication, role assignment and permission enforcement must be validated by the Spring Security backend on every protected API request.</div>
    </div>
  )
}

export default RoleManagement


