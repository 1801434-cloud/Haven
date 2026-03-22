import GraveLocator from './GraveLocator'

export default function VisitorView({ records, onLogout }) {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--deep)' }}>
      {/* Visitor Topbar */}
      <div className="visitor-topbar">
        <div className="visitor-topbar-inner">
          <div className="visitor-logo">
            <div className="visitor-logo-icon">✟</div>
            <div>
              <div className="visitor-logo-name">Haven of Infinity</div>
              <div className="visitor-logo-sub">Visitor Portal</div>
            </div>
          </div>
          <div className="visitor-topbar-right">
            <div className="visitor-badge">👥 Visitor</div>
            <button className="btn btn-outline btn-sm" onClick={onLogout}>← Exit</button>
          </div>
        </div>
      </div>

      {/* Read-only Grave Locator */}
      <GraveLocator records={records} />
    </div>
  )
}
