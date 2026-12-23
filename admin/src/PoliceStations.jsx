import { useMemo, useState } from 'react'
import './PoliceStations.css'

const initialStations = [
  {
    id: 1,
    code: 'MH-AUR-001',
    name: 'City Police Station',
    city: 'Aurangabad',
    district: 'Chhatrapati Sambhajinagar',
    state: 'Maharashtra',
    address: 'City Centre, Main Road',
    phone: '0240-2331001',
    officers: 24,
    status: 'Active'
  },
  {
    id: 2,
    code: 'MH-AUR-002',
    name: 'Central Police Station',
    city: 'Aurangabad',
    district: 'Chhatrapati Sambhajinagar',
    state: 'Maharashtra',
    address: 'Central Market Road',
    phone: '0240-2331002',
    officers: 18,
    status: 'Active'
  },
  {
    id: 3,
    code: 'MH-AUR-003',
    name: 'CIDCO Police Station',
    city: 'Aurangabad',
    district: 'Chhatrapati Sambhajinagar',
    state: 'Maharashtra',
    address: 'CIDCO N-5 Area',
    phone: '0240-2331003',
    officers: 16,
    status: 'Inactive'
  },
  {
    id: 4,
    code: 'MH-PUN-001',
    name: 'Shivaji Nagar Police Station',
    city: 'Pune',
    district: 'Pune',
    state: 'Maharashtra',
    address: 'Shivaji Nagar Main Road',
    phone: '020-25531001',
    officers: 30,
    status: 'Active'
  },
  {
    id: 5,
    code: 'MH-MUM-001',
    name: 'Andheri Police Station',
    city: 'Mumbai',
    district: 'Mumbai Suburban',
    state: 'Maharashtra',
    address: 'Andheri East',
    phone: '022-26831001',
    officers: 21,
    status: 'Inactive'
  }
]

const emptyForm = {
  code: '',
  name: '',
  city: '',
  district: '',
  state: 'Maharashtra',
  address: '',
  phone: '',
  officers: 0
}

export default function PoliceStations() {
  const [stations, setStations] = useState(initialStations)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const activeCount = stations.filter(s => s.status === 'Active').length
  const inactiveCount = stations.filter(s => s.status === 'Inactive').length
  const totalOfficers = stations.reduce((sum, s) => sum + Number(s.officers || 0), 0)

  const filteredStations = useMemo(() => {
    const term = search.toLowerCase().trim()

    return stations.filter(station => {
      const matchesSearch = [
        station.name,
        station.code,
        station.city,
        station.district
      ].some(value => value.toLowerCase().includes(term))

      const matchesFilter = filter === 'All' || station.status === filter

      return matchesSearch && matchesFilter
    })
  }, [stations, search, filter])

  const openAdd = () => {
    setEditingId(null)
    setForm(emptyForm)
    setModalOpen(true)
  }

  const openEdit = station => {
    setEditingId(station.id)
    setForm({
      code: station.code,
      name: station.name,
      city: station.city,
      district: station.district,
      state: station.state,
      address: station.address,
      phone: station.phone,
      officers: station.officers
    })
    setModalOpen(true)
  }

  const updateField = event => {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
  }

  const saveStation = event => {
    event.preventDefault()

    const duplicateCode = stations.some(
      station =>
        station.code.toLowerCase() === form.code.trim().toLowerCase() &&
        station.id !== editingId
    )

    if (duplicateCode) {
      window.alert('A station with this code already exists.')
      return
    }

    const cleanForm = {
      ...form,
      code: form.code.trim(),
      name: form.name.trim(),
      city: form.city.trim(),
      district: form.district.trim(),
      state: form.state.trim(),
      address: form.address.trim(),
      phone: form.phone.trim(),
      officers: Number(form.officers) || 0
    }

    if (editingId !== null) {
      setStations(current =>
        current.map(station =>
          station.id === editingId
            ? { ...station, ...cleanForm }
            : station
        )
      )
    } else {
      setStations(current => [
        ...current,
        {
          id: Math.max(0, ...current.map(station => station.id)) + 1,
          ...cleanForm,
          status: 'Active'
        }
      ])
    }

    setModalOpen(false)
    setForm(emptyForm)
  }

  const toggleStatus = id => {
    setStations(current =>
      current.map(station =>
        station.id === id
          ? {
              ...station,
              status: station.status === 'Active' ? 'Inactive' : 'Active'
            }
          : station
      )
    )
  }

  const deleteStation = id => {
    const station = stations.find(item => item.id === id)

    if (!station) return

    if (window.confirm(`Delete ${station.name}? This cannot be undone.`)) {
      setStations(current => current.filter(item => item.id !== id))
    }
  }

  return (
    <section className="stations-page">
      <div className="stations-heading">
        <div>
          <span className="stations-eyebrow">ADMINISTRATION / MANAGEMENT</span>
          <h1>Police Stations</h1>
          <p>Manage registered police stations and their operational status.</p>
        </div>

        <button className="station-primary-btn" onClick={openAdd}>
          <span>＋</span> Add Police Station
        </button>
      </div>

      <div className="station-stat-grid">
        <article className="station-stat-card">
          <span className="station-stat-icon purple">▦</span>
          <div>
            <p>Total Stations</p>
            <strong>{stations.length}</strong>
          </div>
        </article>

        <article className="station-stat-card">
          <span className="station-stat-icon green">✓</span>
          <div>
            <p>Active Stations</p>
            <strong>{activeCount}</strong>
          </div>
        </article>

        <article className="station-stat-card">
          <span className="station-stat-icon orange">Ⅱ</span>
          <div>
            <p>Inactive Stations</p>
            <strong>{inactiveCount}</strong>
          </div>
        </article>

        <article className="station-stat-card">
          <span className="station-stat-icon blue">♙</span>
          <div>
            <p>Listed Officers</p>
            <strong>{totalOfficers}</strong>
          </div>
        </article>
      </div>

      <div className="station-toolbar">
        <div className="station-search">
          <span>⌕</span>
          <input
            value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder="Search station, code, city or district..."
          />
        </div>

        <select
          value={filter}
          onChange={event => setFilter(event.target.value)}
          aria-label="Filter station status"
        >
          <option value="All">All Stations</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="station-table-card">
        <div className="station-table-heading">
          <div>
            <h2>Registered Stations</h2>
            <p>{filteredStations.length} stations found</p>
          </div>
          <span className="station-demo-label">DEMO DATA</span>
        </div>

        <div className="station-table-wrap">
          <table className="station-table">
            <thead>
              <tr>
                <th>Station</th>
                <th>Station Code</th>
                <th>Location</th>
                <th>Officers</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStations.map(station => (
                <tr key={station.id}>
                  <td>
                    <div className="station-name-cell">
                      <span className="station-avatar">PS</span>
                      <div>
                        <strong>{station.name}</strong>
                        <small>{station.phone}</small>
                      </div>
                    </div>
                  </td>

                  <td><span className="station-code">{station.code}</span></td>

                  <td>
                    <strong>{station.city}</strong>
                    <small className="station-subtext">{station.district}</small>
                  </td>

                  <td>{station.officers}</td>

                  <td>
                    <span className={`station-status ${station.status.toLowerCase()}`}>
                      {station.status}
                    </span>
                  </td>

                  <td>
                    <div className="station-actions">
                      <button onClick={() => openEdit(station)}>Edit</button>
                      <button onClick={() => toggleStatus(station.id)}>
                        {station.status === 'Active' ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        className="station-delete-btn"
                        onClick={() => deleteStation(station.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredStations.length === 0 && (
                <tr>
                  <td colSpan="6" className="station-empty">
                    No police stations match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="station-notice">
        <strong>Demo mode:</strong> Station changes currently exist only in local
        React state. Backend and MySQL persistence will be integrated later.
      </div>

      {modalOpen && (
        <div className="station-modal-backdrop" onMouseDown={event => {
          if (event.target === event.currentTarget) setModalOpen(false)
        }}>
          <form className="station-modal" onSubmit={saveStation}>
            <div className="station-modal-heading">
              <div>
                <span className="stations-eyebrow">STATION DIRECTORY</span>
                <h2>{editingId !== null ? 'Edit Police Station' : 'Add Police Station'}</h2>
              </div>
              <button type="button" className="station-close" onClick={() => setModalOpen(false)}>×</button>
            </div>

            <div className="station-form-grid">
              <label>
                Station Name *
                <input name="name" value={form.name} onChange={updateField} required />
              </label>

              <label>
                Station Code *
                <input name="code" value={form.code} onChange={updateField} required />
              </label>

              <label>
                City *
                <input name="city" value={form.city} onChange={updateField} required />
              </label>

              <label>
                District *
                <input name="district" value={form.district} onChange={updateField} required />
              </label>

              <label>
                State *
                <input name="state" value={form.state} onChange={updateField} required />
              </label>

              <label>
                Contact Number *
                <input name="phone" value={form.phone} onChange={updateField} required />
              </label>

              <label className="station-full-field">
                Address *
                <textarea name="address" value={form.address} onChange={updateField} required rows="3" />
              </label>

              <label>
                Number of Officers
                <input
                  name="officers"
                  type="number"
                  min="0"
                  value={form.officers}
                  onChange={updateField}
                />
              </label>
            </div>

            <div className="station-modal-actions">
              <button type="button" className="station-cancel-btn" onClick={() => setModalOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="station-primary-btn">
                {editingId !== null ? 'Save Changes' : 'Add Station'}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  )
}
