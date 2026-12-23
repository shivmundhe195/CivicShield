import { useState } from 'react'
import './AdminSettings.css'

const initialProfile = {
  name: 'System Admin',
  email: 'admin@civicshield.in',
  phone: '+91 98765 43210',
  designation: 'Super Administrator',
  department: 'CivicShield Administration'
}

function AdminSettings() {
  const [section, setSection] = useState('Profile')
  const [profile, setProfile] = useState(initialProfile)
  const [savedProfile, setSavedProfile] = useState(initialProfile)
  const [photo, setPhoto] = useState('')
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' })
  const [passwordMessage, setPasswordMessage] = useState('')
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    incidents: true,
    verification: true,
    security: true,
    weekly: false
  })
  const [security, setSecurity] = useState({
    twoFactor: false,
    loginAlerts: true
  })
  const [preferences, setPreferences] = useState({
    language: 'English',
    timezone: 'Asia/Kolkata',
    dateFormat: 'DD/MM/YYYY'
  })
  const [sessions, setSessions] = useState([
    { id: 1, device: 'Current browser', location: 'Current session', time: 'Active now', current: true },
    { id: 2, device: 'Windows desktop', location: 'Previous login', time: 'Yesterday', current: false }
  ])
  const [message, setMessage] = useState('')

  const sections = [
    { name: 'Profile', icon: '♙', description: 'Personal information' },
    { name: 'Password', icon: '♢', description: 'Update account password' },
    { name: 'Notifications', icon: '♧', description: 'Alert preferences' },
    { name: 'Security', icon: '⬡', description: 'Account protection' },
    { name: 'Sessions', icon: '▣', description: 'Active login sessions' },
    { name: 'Preferences', icon: '⚙', description: 'System preferences' }
  ]

  const updateProfile = (key, value) => {
    setProfile(previous => ({ ...previous, [key]: value }))
    setMessage('')
  }

  const saveProfile = (event) => {
    event.preventDefault()
    if (!profile.name.trim() || !profile.email.trim()) {
      setMessage('Name and email are required.')
      return
    }
    setSavedProfile({ ...profile })
    setMessage('Profile updated successfully. Demo changes are stored in this session.')
  }

  const changePassword = (event) => {
    event.preventDefault()
    setPasswordMessage('')
    if (!passwords.current || !passwords.next || !passwords.confirm) {
      setPasswordMessage('Please complete all password fields.')
      return
    }
    if (passwords.next.length < 8) {
      setPasswordMessage('New password must contain at least 8 characters.')
      return
    }
    if (passwords.next !== passwords.confirm) {
      setPasswordMessage('New password and confirmation do not match.')
      return
    }
    setPasswordMessage('Demo validation successful. Connect the backend to change your actual password.')
    setPasswords({ current: '', next: '', confirm: '' })
  }

  const toggle = (group, key) => {
    if (group === 'notifications') {
      setNotifications(previous => ({ ...previous, [key]: !previous[key] }))
    } else {
      setSecurity(previous => ({ ...previous, [key]: !previous[key] }))
    }
    setMessage('Preference updated for this demo session.')
  }

  const handlePhoto = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setMessage('Please select an image file.')
      return
    }
    setPhoto(URL.createObjectURL(file))
    setMessage('Profile photo preview updated.')
  }

  const renderToggle = (label, description, value, onChange) => (
    <div className="as-toggle-row">
      <div><strong>{label}</strong><p>{description}</p></div>
      <button type="button" className={`as-switch ${value ? 'enabled' : ''}`} onClick={onChange} role="switch" aria-checked={value}>
        <span />
      </button>
    </div>
  )

  return (
    <div className="admin-settings">
      <div className="as-heading">
        <div>
          <div className="as-eyebrow">ACCOUNT MANAGEMENT</div>
          <h1>Admin Profile & Settings</h1>
          <p>Manage your administrator account, security and preferences.</p>
        </div>
        <div className="as-account-badge"><span>●</span> Administrator account</div>
      </div>

      <div className="as-layout">
        <aside className="as-menu">
          <div className="as-menu-profile">
            <div className="as-avatar">{photo ? <img src={photo} alt="Admin profile" /> : profile.name.charAt(0).toUpperCase()}</div>
            <div><strong>{profile.name}</strong><small>{profile.designation}</small></div>
          </div>
          <div className="as-menu-items">
            {sections.map(item => (
              <button key={item.name} className={section === item.name ? 'as-menu-item active' : 'as-menu-item'} onClick={() => { setSection(item.name); setMessage('') }}>
                <span className="as-menu-icon">{item.icon}</span>
                <span><strong>{item.name}</strong><small>{item.description}</small></span>
                <b>›</b>
              </button>
            ))}
          </div>
        </aside>

        <section className="as-panel">
          {section === 'Profile' && (
            <>
              <div className="as-panel-heading"><div><h2>Personal Information</h2><p>Update your administrator profile details.</p></div><span className="as-panel-icon">♙</span></div>
              <form onSubmit={saveProfile}>
                <div className="as-photo-row">
                  <div className="as-large-avatar">{photo ? <img src={photo} alt="Profile preview" /> : profile.name.charAt(0).toUpperCase()}</div>
                  <div><strong>Profile photo</strong><p>Choose an image to preview your profile picture.</p><label className="as-outline-button">Upload photo<input type="file" accept="image/*" onChange={handlePhoto} hidden /></label></div>
                </div>
                <div className="as-form-grid">
                  <label>Full name<input value={profile.name} onChange={e => updateProfile('name', e.target.value)} required /></label>
                  <label>Email address<input type="email" value={profile.email} onChange={e => updateProfile('email', e.target.value)} required /></label>
                  <label>Phone number<input value={profile.phone} onChange={e => updateProfile('phone', e.target.value)} /></label>
                  <label>Designation<input value={profile.designation} onChange={e => updateProfile('designation', e.target.value)} /></label>
                  <label className="as-full-width">Department<input value={profile.department} onChange={e => updateProfile('department', e.target.value)} /></label>
                </div>
                <div className="as-form-footer"><button className="as-primary-button" type="submit">Save Profile Changes</button></div>
              </form>
            </>
          )}

          {section === 'Password' && (
            <>
              <div className="as-panel-heading"><div><h2>Change Password</h2><p>Keep your administrator account protected.</p></div><span className="as-panel-icon">♢</span></div>
              <form onSubmit={changePassword} className="as-password-form">
                <label>Current password<input type="password" value={passwords.current} onChange={e => setPasswords({ ...passwords, current: e.target.value })} autoComplete="current-password" /></label>
                <label>New password<input type="password" value={passwords.next} onChange={e => setPasswords({ ...passwords, next: e.target.value })} autoComplete="new-password" /></label>
                <label>Confirm new password<input type="password" value={passwords.confirm} onChange={e => setPasswords({ ...passwords, confirm: e.target.value })} autoComplete="new-password" /></label>
                <div className="as-info-box"><span>ⓘ</span><div><strong>Password requirements</strong><p>Use at least 8 characters. A combination of letters, numbers and symbols is recommended.</p></div></div>
                {passwordMessage && <div className="as-message">{passwordMessage}</div>}
                <button className="as-primary-button" type="submit">Update Password</button>
              </form>
            </>
          )}

          {section === 'Notifications' && (
            <>
              <div className="as-panel-heading"><div><h2>Notification Preferences</h2><p>Choose which updates you want to receive.</p></div><span className="as-panel-icon">♧</span></div>
              <div className="as-settings-group"><h3>Delivery channels</h3>
                {renderToggle('Email notifications', 'Receive account and system updates by email.', notifications.email, () => toggle('notifications', 'email'))}
                {renderToggle('Push notifications', 'Allow browser or device push alerts.', notifications.push, () => toggle('notifications', 'push'))}
              </div>
              <div className="as-settings-group"><h3>Notification types</h3>
                {renderToggle('Incident alerts', 'Updates about new and urgent incidents.', notifications.incidents, () => toggle('notifications', 'incidents'))}
                {renderToggle('Police verification', 'Updates about officer registration and approval.', notifications.verification, () => toggle('notifications', 'verification'))}
                {renderToggle('Security alerts', 'Important account and login notifications.', notifications.security, () => toggle('notifications', 'security'))}
                {renderToggle('Weekly summary', 'Receive a weekly administrative activity summary.', notifications.weekly, () => toggle('notifications', 'weekly'))}
              </div>
            </>
          )}

          {section === 'Security' && (
            <>
              <div className="as-panel-heading"><div><h2>Security Settings</h2><p>Review account protection preferences.</p></div><span className="as-panel-icon">⬡</span></div>
              <div className="as-security-card"><div className="as-security-symbol">✓</div><div><strong>Administrator account</strong><p>Security controls shown here are interface demonstrations.</p><span className="as-status-pill">Demo account</span></div></div>
              <div className="as-settings-group">
                {renderToggle('Two-factor authentication', 'Enable an additional verification step at login.', security.twoFactor, () => toggle('security', 'twoFactor'))}
                {renderToggle('Login alerts', 'Show alerts when a new login is detected.', security.loginAlerts, () => toggle('security', 'loginAlerts'))}
              </div>
              <div className="as-info-box"><span>ⓘ</span><div><strong>Backend integration required</strong><p>Real two-factor authentication, password enforcement and login monitoring must be implemented securely on the server.</p></div></div>
            </>
          )}

          {section === 'Sessions' && (
            <>
              <div className="as-panel-heading"><div><h2>Login Sessions</h2><p>Review the devices listed in this demo account.</p></div><span className="as-panel-icon">▣</span></div>
              <div className="as-session-list">
                {sessions.map(session => (
                  <div className="as-session" key={session.id}>
                    <div className="as-session-icon">▣</div>
                    <div className="as-session-info"><strong>{session.device}</strong><p>{session.location} · {session.time}</p>{session.current && <span className="as-status-pill">Current session</span>}</div>
                    {!session.current && <button className="as-danger-button" onClick={() => setSessions(previous => previous.filter(item => item.id !== session.id))}>Remove</button>}
                  </div>
                ))}
              </div>
              <div className="as-info-box"><span>ⓘ</span><div><strong>Demo session management</strong><p>Removing a listed session only updates this screen. Actual session revocation requires backend authentication support.</p></div></div>
            </>
          )}

          {section === 'Preferences' && (
            <>
              <div className="as-panel-heading"><div><h2>System Preferences</h2><p>Customize your administrative workspace.</p></div><span className="as-panel-icon">⚙</span></div>
              <div className="as-preference-form">
                <label>Language<select value={preferences.language} onChange={e => setPreferences({ ...preferences, language: e.target.value })}><option>English</option><option>Hindi</option><option>Marathi</option></select></label>
                <label>Timezone<select value={preferences.timezone} onChange={e => setPreferences({ ...preferences, timezone: e.target.value })}><option value="Asia/Kolkata">India Standard Time (IST)</option><option value="UTC">UTC</option><option value="America/New_York">Eastern Time</option><option value="Europe/London">London</option></select></label>
                <label>Date format<select value={preferences.dateFormat} onChange={e => setPreferences({ ...preferences, dateFormat: e.target.value })}><option>DD/MM/YYYY</option><option>MM/DD/YYYY</option><option>YYYY-MM-DD</option></select></label>
                <div className="as-info-box"><span>☾</span><div><strong>Appearance</strong><p>Use the theme button in the dashboard top bar to switch between Light and Dark Mode.</p></div></div>
                <button className="as-primary-button" onClick={() => setMessage('Preferences saved for this demo session.')}>Save Preferences</button>
              </div>
            </>
          )}

          {message && <div className="as-message" role="status">{message}</div>}
          <div className="as-demo-note">Demo interface · Changes are stored locally in the current page session. Backend integration is required for persistent account and security changes.</div>
        </section>
      </div>
    </div>
  )
}

export default AdminSettings
