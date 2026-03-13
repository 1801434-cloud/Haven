import { SECTIONS } from '../lib/constants'

export default function Reports({ records }) {
  const occupied  = records.filter(r => r.status === 'occupied')
  const available = records.filter(r => r.status === 'available')
  const reserved  = records.filter(r => r.status === 'reserved')

  const bySec = SECTIONS.map(s => ({
    section:   s,
    occupied:  records.filter(r => r.section === s && r.status === 'occupied').length,
    available: records.filter(r => r.section === s && r.status === 'available').length,
    reserved:  records.filter(r => r.section === s && r.status === 'reserved').length,
  }))

  const byLotType = {}
  records.forEach(r => {
    const lt = r.lot_type || 'standard'
    byLotType[lt] = (byLotType[lt] || 0) + 1
  })

  return (
    <div className="page-enter">
      <div className="header-bg">
        <div className="section-title" style={{ fontSize: '1.8rem' }}>Reports & Analytics</div>
        <div className="section-sub">Administrative summary and cemetery statistics</div>
      </div>
      <div className="page-content">
        <div className="grid-2">
          {/* By Section */}
          <div className="card">
            <div className="card-title">📊 By Section</div>
            <table>
              <thead>
                <tr><th>Section</th><th>Occupied</th><th>Reserved</th><th>Available</th></tr>
              </thead>
              <tbody>
                {bySec.map(s => (
                  <tr key={s.section}>
                    <td><strong style={{ color: 'var(--gold)' }}>Section {s.section}</strong></td>
                    <td style={{ color: '#e05c5c' }}>{s.occupied}</td>
                    <td style={{ color: '#5c9de0' }}>{s.reserved}</td>
                    <td style={{ color: '#4caf7d' }}>{s.available}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* By Lot Type */}
          <div className="card">
            <div className="card-title">🪦 By Lot Type</div>
            {Object.entries(byLotType).length === 0 ? (
              <div style={{ color: 'var(--text-muted)', fontSize: '.85rem' }}>No data yet.</div>
            ) : Object.entries(byLotType).map(([lt, cnt]) => (
              <div key={lt} style={{ marginBottom: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.85rem', marginBottom: '6px' }}>
                  <span style={{ textTransform: 'capitalize' }}>{lt}</span>
                  <span style={{ color: 'var(--gold)' }}>{cnt} plots</span>
                </div>
                <div style={{ height: '8px', background: 'rgba(255,255,255,.06)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${(cnt / records.length * 100) || 0}%`, height: '100%', background: 'linear-gradient(90deg,var(--gold-dark),var(--gold))', borderRadius: '4px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="card" style={{ marginTop: '20px' }}>
          <div className="card-title">📋 Full Cemetery Summary</div>
          <div className="grid-3" style={{ marginBottom: '20px' }}>
            {[
              { label: 'Total Records',   val: records.length,    icon: '📁' },
              { label: 'Occupied Plots',  val: occupied.length,   icon: '⚰️' },
              { label: 'Available Plots', val: available.length,  icon: '✅' },
              { label: 'Reserved Plots',  val: reserved.length,   icon: '🔒' },
              { label: 'Occupancy Rate',  val: `${records.length ? ((occupied.length / records.length) * 100).toFixed(1) : 0}%`, icon: '📈' },
              { label: 'Sections',        val: SECTIONS.length,   icon: '🗺️' },
            ].map((s, i) => (
              <div key={i} style={{ background: 'var(--dark)', border: '1px solid var(--border)', borderRadius: '10px', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem', marginBottom: '6px' }}>{s.icon}</div>
                <div style={{ fontSize: '1.4rem', fontFamily: 'Cormorant Garamond', color: 'var(--gold)', fontWeight: 600 }}>{s.val}</div>
                <div style={{ fontSize: '.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginTop: '4px' }}>{s.label}</div>
              </div>
            ))}
          </div>
          <button className="btn btn-outline btn-sm" onClick={() => window.print()}>🖨️ Print Report</button>
        </div>
      </div>
    </div>
  )
}
