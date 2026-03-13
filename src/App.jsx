import { useState, useCallback, useEffect } from 'react'
import { dbQuery } from './lib/db'

// Pages & components
import Toast       from './components/Toast'
import LandingPage from './pages/LandingPage'
import LoginModal  from './pages/LoginModal'
import VisitorView from './pages/VisitorView'
import Dashboard   from './pages/Dashboard'
import GraveLocator from './pages/GraveLocator'
import PlotMap     from './pages/PlotMap'
import GraveRecords from './pages/GraveRecords'
import Reports     from './pages/Reports'
import Settings    from './pages/Settings'

const ADMIN_NAV = [
  { id: 'dashboard', icon: '🏛️', label: 'Dashboard'    },
  { id: 'locator',   icon: '🔍', label: 'Grave Locator' },
  { id: 'map',       icon: '🗺️', label: 'Plot Map'      },
  { id: 'records',   icon: '📋', label: 'Grave Records' },
  { id: 'reports',   icon: '📊', label: 'Reports'       },
  { id: 'settings',  icon: '⚙️', label: 'Settings'      },
]

export default function App() {
  // Screen: 'landing' | 'login' | 'app' | 'visitor'
  const [screen,      setScreen]      = useState('landing')
  const [loginRole,   setLoginRole]   = useState(null)
  const [currentUser, setCurrentUser] = useState(null)
  const [page,        setPage]        = useState('dashboard')
  const [records,     setRecords]     = useState([])
  const [toasts,      setToasts]      = useState([])
  const [dbReady,     setDbReady]     = useState(false)

  /* ── Toast helpers ──────────────────────────────────── */
  const addToast = useCallback((msg, type = 'success') => {
    const id = Date.now()
    setToasts(t => [...t, { id, msg, type }])
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(t => t.filter(x => x.id !== id))
  }, [])

  /* ── DB loader ──────────────────────────────────────── */
  const loadRecords = useCallback(async () => {
    try {
      const data = await dbQuery('grave_records')
      setRecords(data)
      setDbReady(true)
    } catch {
      setDbReady(false)
    }
  }, [])

  useEffect(() => {
    if (screen === 'app' || screen === 'visitor') loadRecords()
  }, [screen, loadRecords])

  /* ── Auth handlers ──────────────────────────────────── */
  const handleLoginTrigger = (role) => { setLoginRole(role); setScreen('login') }

  const handleLoginSuccess = (user) => {
    setCurrentUser(user)
    setScreen(user.role === 'admin' ? 'app' : 'visitor')
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setScreen('landing')
    setPage('dashboard')
  }

  /* ── Page renderer ──────────────────────────────────── */
  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <Dashboard    records={records} onNav={setPage} />
      case 'locator':   return <GraveLocator records={records} />
      case 'map':       return <PlotMap      records={records} onRefresh={loadRecords} toast={addToast} />
      case 'records':   return <GraveRecords records={records} onRefresh={loadRecords} toast={addToast} />
      case 'reports':   return <Reports      records={records} />
      case 'settings':  return <Settings     toast={addToast} />
      default:          return null
    }
  }

  /* ── Toast layer (shared across all screens) ──────── */
  const ToastLayer = () => (
    <>
      {toasts.map(t => (
        <Toast key={t.id} msg={t.msg} type={t.type} onDone={() => removeToast(t.id)} />
      ))}
    </>
  )

  /* ════════════════════════════════════════════════════
     SCREEN: Landing
  ════════════════════════════════════════════════════ */
  if (screen === 'landing') {
    return (
      <>
        <LandingPage onLogin={handleLoginTrigger} />
        <ToastLayer />
      </>
    )
  }

  /* ════════════════════════════════════════════════════
     SCREEN: Login modal overlaid on landing
  ════════════════════════════════════════════════════ */
  if (screen === 'login') {
    return (
      <>
        <LandingPage onLogin={handleLoginTrigger} />
        <LoginModal
          role={loginRole}
          onSuccess={handleLoginSuccess}
          onClose={() => setScreen('landing')}
          onSwitch={(r) => setLoginRole(r)}
        />
        <ToastLayer />
      </>
    )
  }

  /* ════════════════════════════════════════════════════
     SCREEN: Visitor Portal (read-only)
  ════════════════════════════════════════════════════ */
  if (screen === 'visitor') {
    return (
      <>
        <VisitorView records={records} onLogout={handleLogout} />
        <ToastLayer />
      </>
    )
  }

  /* ════════════════════════════════════════════════════
     SCREEN: Admin CMS
  ════════════════════════════════════════════════════ */
  return (
    <div className="app-shell">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon">✟</div>
          <h1>Haven of Infinity</h1>
          <p>Memorial Garden CMS</p>
        </div>

        <nav className="nav">
          <div className="nav-section">
            <div className="nav-label">Navigation</div>
            {ADMIN_NAV.map(n => (
              <button
                key={n.id}
                className={`nav-item ${page === n.id ? 'active' : ''}`}
                onClick={() => setPage(n.id)}
              >
                <span className="nav-icon">{n.icon}</span>
                {n.label}
              </button>
            ))}
          </div>
        </nav>

        <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)' }}>
          <button
            className="nav-item"
            style={{ color: 'var(--red)', width: '100%' }}
            onClick={handleLogout}
          >
            <span className="nav-icon">🚪</span> Logout
          </button>
        </div>

        <div className="sidebar-footer">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
            <div style={{
              width: 7, height: 7, borderRadius: '50%',
              background: dbReady ? 'var(--green)' : 'var(--red)',
            }} />
            <span>{dbReady ? 'Supabase Connected' : 'DB Disconnected'}</span>
          </div>
          <div style={{ marginTop: '6px', opacity: .5 }}>v1.0 · Lipa City, Batangas</div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main">
        <div className="topbar">
          <div className="topbar-title">
            ✟ {ADMIN_NAV.find(n => n.id === page)?.label || 'CMS'}
          </div>
          <div className="topbar-right">
            <span className="badge">Admin</span>
            <div className="user-chip">🏛️ {currentUser?.name || 'Administrator'}</div>
          </div>
        </div>
        {renderPage()}
      </main>

      <ToastLayer />
    </div>
  )
}
