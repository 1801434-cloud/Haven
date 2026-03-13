export default function Dashboard({ records, onNav }) {
  const occupied  = records.filter(r => r.status === 'occupied').length
  const available = records.filter(r => r.status === 'available').length
  const reserved  = records.filter(r => r.status === 'reserved').length

  return (
    <div className="page-enter">
      <div className="header-bg">
        <div className="section-title" style={{ fontSize: '1.8rem' }}>Dashboard</div>
        <div className="section-sub">Haven of Infinity Memorial Garden – Overview</div>
      </div>
      <div className="page-content">
        <div className="stats-grid">
          {[
            { label: 'Total Plots', value: records.length, icon: '🗺️', delta: '+2 this month',        dir: 'up' },
            { label: 'Occupied',    value: occupied,        icon: '⚰️', delta: `${((occupied / Math.max(records.length, 1)) * 100).toFixed(0)}% occupancy`, dir: 'up' },
            { label: 'Available',   value: available,       icon: '✅', delta: 'Ready for purchase',   dir: '' },
            { label: 'Reserved',    value: reserved,        icon: '🔒', delta: 'Pending completion',   dir: '' },
          ].map((s, i) => (
            <div className="stat-card" key={i}>
              <div className="stat-icon">{s.icon}</div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <div className={`stat-delta ${s.dir}`}>{s.delta}</div>
            </div>
          ))}
        </div>

        <div className="grid-2">
          <div className="card">
            <div className="card-title">✟ Recent Burials</div>
            {records.filter(r => r.status === 'occupied').length === 0 ? (
              <div style={{ color: 'var(--text-muted)', fontSize: '.85rem' }}>
                No records yet. Add burial records to see them here.
              </div>
            ) : records.filter(r => r.status === 'occupied').slice(0, 6).map((r, i) => (
              <div className="activity-item" key={i}>
                <div className="activity-dot" style={{ background: 'var(--gold)' }} />
                <div className="activity-info">
                  <div className="activity-name">{r.deceased_name}</div>
                  <div className="activity-meta">
                    Plot {r.section}-{r.row}{r.col} · {r.date_of_burial ? new Date(r.date_of_burial).toLocaleDateString() : 'N/A'}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-title">📊 Plot Status Overview</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { label: 'Occupied',  count: occupied,  color: '#e05c5c', pct: (occupied  / Math.max(records.length, 1) * 100).toFixed(0) },
                { label: 'Available', count: available, color: '#4caf7d', pct: (available / Math.max(records.length, 1) * 100).toFixed(0) },
                { label: 'Reserved',  count: reserved,  color: '#5c9de0', pct: (reserved  / Math.max(records.length, 1) * 100).toFixed(0) },
              ].map((b, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.82rem', marginBottom: '6px' }}>
                    <span style={{ color: 'var(--text-muted)' }}>{b.label}</span>
                    <span style={{ color: b.color }}>{b.count} ({b.pct}%)</span>
                  </div>
                  <div style={{ height: '8px', background: 'rgba(255,255,255,.06)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${b.pct}%`, height: '100%', background: b.color, borderRadius: '4px', transition: 'width .6s ease' }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button className="btn btn-primary btn-sm" onClick={() => onNav('records')}>+ Add Record</button>
              <button className="btn btn-outline btn-sm" onClick={() => onNav('locator')}>🔍 Locator</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
