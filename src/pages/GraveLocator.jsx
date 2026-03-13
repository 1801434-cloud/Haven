import { useState, useEffect, useRef } from 'react'
import { SAMPLE_360, SAMPLE_360B } from '../lib/constants'

export default function GraveLocator({ records }) {
  const [query,    setQuery]    = useState('')
  const [results,  setResults]  = useState([])
  const [selected, setSelected] = useState(null)
  const viewerRef    = useRef(null)
  const pannellumRef = useRef(null)

  const handleSearch = () => {
    if (!query.trim()) { setResults(records); return }
    const q = query.toLowerCase()
    setResults(records.filter(r =>
      r.deceased_name?.toLowerCase().includes(q) ||
      r.section?.toLowerCase().includes(q) ||
      r.owner_name?.toLowerCase().includes(q) ||
      `${r.section}-${r.row}${r.col}`.toLowerCase().includes(q)
    ))
  }

  useEffect(() => { setResults(records) }, [records])

  useEffect(() => {
    if (selected && viewerRef.current) {
      if (pannellumRef.current) { try { pannellumRef.current.destroy() } catch {} }
      const imgUrl = selected.panorama_url || (selected.section <= 'C' ? SAMPLE_360 : SAMPLE_360B)
      const timer = setTimeout(() => {
        try {
          pannellumRef.current = window.pannellum.viewer('pannellum-viewer', {
            type:         'equirectangular',
            panorama:     imgUrl,
            autoLoad:     true,
            autoRotate:   -2,
            showControls: true,
            compass:      true,
            northOffset:  247.5,
            hotSpots: [
              { pitch: -20, yaw: 0, type: 'info', text: `Plot ${selected.section}-${selected.row}${selected.col}` },
            ],
          })
        } catch (e) { console.error(e) }
      }, 100)
      return () => clearTimeout(timer)
    }
    return () => {
      if (pannellumRef.current) {
        try { pannellumRef.current.destroy(); pannellumRef.current = null } catch {}
      }
    }
  }, [selected])

  return (
    <div className="page-enter">
      <div className="header-bg">
        <div className="section-title" style={{ fontSize: '1.8rem' }}>Grave Locator</div>
        <div className="section-sub">Search and locate graves with interactive 360° plot view</div>
      </div>
      <div className="page-content">
        <div className="locator-layout">

          {/* Left: Search panel */}
          <div>
            <div className="search-bar" style={{ flexDirection: 'column', gap: '8px' }}>
              <input
                placeholder="Search name, plot ID, owner…"
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSearch()}
              />
              <button className="btn btn-primary" onClick={handleSearch} style={{ width: '100%' }}>
                🔍 Search Graves
              </button>
            </div>
            <div style={{ fontSize: '.75rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
              {results.length} result{results.length !== 1 ? 's' : ''} found
            </div>
            <div style={{ maxHeight: 'calc(100vh - 320px)', overflowY: 'auto', paddingRight: '4px' }}>
              {results.length === 0 ? (
                <div style={{ color: 'var(--text-muted)', fontSize: '.85rem', textAlign: 'center', padding: '20px' }}>
                  No records found.
                </div>
              ) : results.map(r => (
                <div
                  key={r.id}
                  className={`search-result-item ${selected?.id === r.id ? 'active' : ''}`}
                  onClick={() => setSelected(r)}
                >
                  <div className="result-name">{r.deceased_name || 'Unknown'}</div>
                  <div className="result-meta">
                    Plot {r.section}-{r.row}{r.col} · {r.status}
                    {r.date_of_burial && ` · Buried ${new Date(r.date_of_burial).toLocaleDateString()}`}
                  </div>
                  {r.owner_name && (
                    <div className="result-meta" style={{ color: 'var(--gold)', opacity: .8 }}>
                      Owner: {r.owner_name}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Detail + 360 viewer */}
          <div>
            {selected ? (
              <>
                <div className="card" style={{ marginBottom: '16px' }}>
                  <div className="card-title">✟ {selected.deceased_name}</div>
                  <div style={{ display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
                    <span className={`status-pill status-${selected.status}`}>{selected.status}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '.8rem' }}>
                      Plot: <strong style={{ color: 'var(--gold)' }}>{selected.section}-{selected.row}{selected.col}</strong>
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '.8rem' }}>Type: {selected.lot_type}</span>
                  </div>
                  <div className="info-panel">
                    {[
                      ['Date of Birth',       selected.date_of_birth  ? new Date(selected.date_of_birth).toLocaleDateString()  : '—'],
                      ['Date of Death',       selected.date_of_death  ? new Date(selected.date_of_death).toLocaleDateString()  : '—'],
                      ['Date of Burial',      selected.date_of_burial ? new Date(selected.date_of_burial).toLocaleDateString() : '—'],
                      ['Owner / Next of Kin', selected.owner_name     || '—'],
                      ['Contact',             selected.owner_contact  || '—'],
                      ['Address',             selected.owner_address  || '—'],
                    ].map(([k, v]) => (
                      <div className="info-row" key={k}>
                        <span className="info-key">{k}</span>
                        <span className="info-val">{v}</span>
                      </div>
                    ))}
                    {selected.notes && (
                      <div style={{ marginTop: '12px', padding: '10px', background: 'rgba(201,169,110,.04)', borderRadius: '6px', fontSize: '.82rem', color: 'var(--text-muted)' }}>
                        📝 {selected.notes}
                      </div>
                    )}
                  </div>
                </div>

                <div className="card">
                  <div className="card-title">🌐 360° Plot View</div>
                  <div style={{ marginBottom: '10px', fontSize: '.8rem', color: 'var(--text-muted)' }}>
                    Drag to explore · Scroll to zoom · Click hotspot for info
                  </div>
                  <div id="pannellum-viewer" ref={viewerRef} />
                </div>
              </>
            ) : (
              <div className="card" style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px' }}>
                <div style={{ fontSize: '4rem', opacity: .2 }}>✟</div>
                <div style={{ color: 'var(--text-muted)', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.1rem', marginBottom: '6px' }}>Select a grave to view details</div>
                  <div style={{ fontSize: '.82rem' }}>Search by name, plot ID, or owner name</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
