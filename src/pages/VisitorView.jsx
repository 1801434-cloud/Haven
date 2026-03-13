import GraveLocator from './GraveLocator'

export default function VisitorView({ records, onLogout }) {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--deep)' }}>
      {/* Visitor Topbar */}
      <div style={{
        background: 'rgba(13,17,23,.97)',
        borderBottom: '1px solid var(--border)',
        padding: '14px 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backdropFilter: 'blur(12px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: 36, height: 36,
            background: 'linear-gradient(135deg,var(--gold-dark),var(--gold))',
            borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1rem',
          }}>✟</div>
          <div>
            <div style={{ fontFamily: 'Cormorant Garamond', fontSize: '1.1rem', color: 'var(--gold)' }}>
              Haven of Infinity
            </div>
            <div style={{ fontSize: '.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.1em' }}>
              Visitor Portal
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            background: 'rgba(92,157,224,.12)',
            border: '1px solid rgba(92,157,224,.3)',
            borderRadius: '20px',
            padding: '4px 14px',
            fontSize: '.78rem',
            color: '#5c9de0',
          }}>
            👥 Visitor
          </div>
          <button className="btn btn-outline btn-sm" onClick={onLogout}>← Exit</button>
        </div>
      </div>

      {/* Read-only Grave Locator */}
      <GraveLocator records={records} />
    </div>
  )
}
