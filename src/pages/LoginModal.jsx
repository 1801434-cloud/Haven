import { useState } from 'react'

const ADMIN_CREDS = { username: 'admin',   password: 'haven2025' }
const USER_CREDS  = { username: 'visitor', password: 'haven123'  }

export default function LoginModal({ role, onSuccess, onClose, onSwitch }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')
  const [shake,    setShake]    = useState(false)

  const triggerShake = () => { setShake(true); setTimeout(() => setShake(false), 500) }

  const handleLogin = async () => {
    setError('')
    if (!username || !password) { setError('Please enter your credentials.'); triggerShake(); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    if (role === 'admin') {
      if (username === ADMIN_CREDS.username && password === ADMIN_CREDS.password) {
        onSuccess({ role: 'admin', name: 'Administrator', username })
      } else { setError('Invalid admin credentials. Try: admin / haven2025'); triggerShake() }
    } else {
      if (username === USER_CREDS.username && password === USER_CREDS.password) {
        onSuccess({ role: 'user', name: 'Visitor', username })
      } else { setError('Invalid visitor credentials. Try: visitor / haven123'); triggerShake() }
    }
    setLoading(false)
  }

  const isAdmin = role === 'admin'

  return (
    <div className="login-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={`login-box ${shake ? 'shake' : ''}`}>
        <button className="login-close" onClick={onClose}>✕</button>
        <div className="login-header">
          <div className={`login-avatar ${isAdmin ? 'login-avatar-admin' : 'login-avatar-user'}`}>
            {isAdmin ? '🏛️' : '👥'}
          </div>
          <h2 className="login-title">{isAdmin ? 'Administrator Login' : 'Visitor Portal'}</h2>
          <p className="login-sub">
            {isAdmin ? 'Access the full cemetery management system' : 'Search and locate graves of loved ones'}
          </p>
        </div>
        <div className="login-form">
          <div className="form-group">
            <label>Username</label>
            <div className="input-wrap">
              <span className="input-icon">👤</span>
              <input
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder={isAdmin ? 'admin' : 'visitor'}
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
                style={{ paddingLeft: '38px' }}
              />
            </div>
          </div>
          <div className="form-group" style={{ marginTop: '12px' }}>
            <label>Password</label>
            <div className="input-wrap">
              <span className="input-icon">🔒</span>
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
                style={{ paddingLeft: '38px', paddingRight: '44px' }}
              />
              <button className="pass-toggle" onClick={() => setShowPass(s => !s)}>
                {showPass ? '🙈' : '👁️'}
              </button>
            </div>
          </div>
          {error && <div className="login-error">⚠️ {error}</div>}
          <button
            className={`login-btn ${isAdmin ? 'login-btn-admin' : 'login-btn-user'}`}
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? <><span className="loader" /> Verifying…</> : `Enter ${isAdmin ? 'Admin' : 'Visitor'} Portal`}
          </button>
          <div className="login-hint">
            <span className="hint-label">Demo credentials:</span>
            <code>{isAdmin ? 'admin / haven2025' : 'visitor / haven123'}</code>
          </div>
        </div>
        <div className="login-switch">
          {isAdmin
            ? <>Looking for the visitor portal? <button onClick={() => onSwitch('user')}>Visitor Login</button></>
            : <>Staff member? <button onClick={() => onSwitch('admin')}>Admin Login</button></>}
        </div>
      </div>
    </div>
  )
}
