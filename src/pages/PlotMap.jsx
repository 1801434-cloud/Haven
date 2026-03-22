import { useState } from 'react'
import Modal from '../components/Modal'
import RecordForm from '../components/RecordForm'
import { SECTIONS, ROWS, COLS } from '../lib/constants'
import { dbInsert, dbUpdate } from '../lib/db'

export default function PlotMap({ records, onRefresh, toast }) {
  const [activeSection, setActiveSection] = useState('A')
  const [selectedPlot,  setSelectedPlot]  = useState(null)
  const [showModal,     setShowModal]     = useState(false)
  const [loading,       setLoading]       = useState(false)

  const sectionRecords = records.filter(r => r.section === activeSection)
  const getRecord = (row, col) =>
    sectionRecords.find(r => String(r.row) === String(row) && String(r.col) === String(col))

  const handlePlotClick = (row, col) => {
    const rec = getRecord(row, col)
    setSelectedPlot(rec || { section: activeSection, row: String(row), col: String(col), status: 'available', new: true })
    setShowModal(true)
  }

  async function handleQuickAdd(data) {
    setLoading(true)
    try {
      await dbInsert('grave_records', data)
      toast('Plot record saved', 'success')
      setShowModal(false); setSelectedPlot(null)
      onRefresh()
    } catch (e) { toast('Error: ' + e.message, 'error') }
    finally { setLoading(false) }
  }

  async function handleQuickUpdate(data) {
    setLoading(true)
    try {
      await dbUpdate('grave_records', selectedPlot.id, data)
      toast('Plot updated', 'success')
      setShowModal(false); setSelectedPlot(null)
      onRefresh()
    } catch (e) { toast('Error: ' + e.message, 'error') }
    finally { setLoading(false) }
  }

  return (
    <div className="page-enter">
      <div className="header-bg">
        <div className="section-title" style={{ fontSize: '1.8rem' }}>Interactive Plot Map</div>
        <div className="section-sub">Click any plot to view details or register a new burial</div>
      </div>
      <div className="page-content">
        {/* Section Tabs */}
        <div className="tabs">
          {SECTIONS.map(s => (
            <button key={s} className={`tab ${activeSection === s ? 'active' : ''}`} onClick={() => setActiveSection(s)}>
              Section {s}
            </button>
          ))}
        </div>

        <div className="card">
          {/* Legend */}
          <div className="legend">
            <div className="legend-item"><div className="legend-dot occupied" /><span>Occupied</span></div>
            <div className="legend-item"><div className="legend-dot available" /><span>Available</span></div>
            <div className="legend-item"><div className="legend-dot reserved" /><span>Reserved</span></div>
            <div style={{ marginLeft: 'auto', fontSize: '.78rem', color: 'var(--text-muted)' }}>
              Section {activeSection} · {sectionRecords.length} registered of {ROWS * COLS} plots
            </div>
          </div>

          <div className="plot-grid-container">
            {/* Column headers */}
            <div style={{ display: 'flex', gap: '3px', paddingLeft: '38px', marginBottom: '3px' }}>
              {Array.from({ length: COLS }, (_, i) => (
                <div key={i} style={{ width: 'var(--plot-cell)', textAlign: 'center', fontSize: '.62rem', color: 'var(--text-muted)' }}>
                  {i + 1}
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '3px', overflowX: 'auto', paddingBottom: '6px' }}>
              {/* Row labels */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', flex: '0 0 auto' }}>
                {Array.from({ length: ROWS }, (_, r) => (
                  <div key={r} style={{ width: '32px', height: 'var(--plot-cell)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.62rem', color: 'var(--text-muted)' }}>
                    R{r + 1}
                  </div>
                ))}
              </div>
              {/* Grid cells */}
              <div className="plot-grid" style={{ gridTemplateColumns: `repeat(${COLS}, var(--plot-cell))`, gridTemplateRows: `repeat(${ROWS}, var(--plot-cell))`, flex: '0 0 auto' }}>
                {Array.from({ length: ROWS }, (_, r) =>
                  Array.from({ length: COLS }, (_, c) => {
                    const rec = getRecord(r + 1, c + 1)
                    const st  = rec ? rec.status : 'available'
                    return (
                      <div
                        key={`${r}-${c}`}
                        className={`plot-cell ${st}`}
                        onClick={() => handlePlotClick(r + 1, c + 1)}
                        title={rec ? rec.deceased_name : `Empty – ${activeSection}${r + 1}${c + 1}`}
                      >
                        {rec ? (st === 'occupied' ? '✟' : st === 'reserved' ? '🔒' : '') : ''}
                        <div className="tooltip">
                          {rec ? rec.deceased_name : `Plot ${activeSection}-${r + 1}${c + 1} · Available`}
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </div>
          </div>
        </div>

        {showModal && selectedPlot && (
          <Modal
            title={selectedPlot.new
              ? `Register Plot ${selectedPlot.section}-${selectedPlot.row}${selectedPlot.col}`
              : `Plot ${selectedPlot.section}-${selectedPlot.row}${selectedPlot.col}`}
            onClose={() => { setShowModal(false); setSelectedPlot(null) }}
          >
            {selectedPlot.new ? (
              <RecordForm initial={selectedPlot} onSave={handleQuickAdd} loading={loading} />
            ) : (
              <div>
                <div className="info-panel" style={{ marginBottom: '20px' }}>
                  {[
                    ['Deceased',      selectedPlot.deceased_name || '—'],
                    ['Status',        selectedPlot.status],
                    ['Date of Burial', selectedPlot.date_of_burial ? new Date(selectedPlot.date_of_burial).toLocaleDateString() : '—'],
                    ['Owner',         selectedPlot.owner_name    || '—'],
                    ['Contact',       selectedPlot.owner_contact || '—'],
                  ].map(([k, v]) => (
                    <div className="info-row" key={k}>
                      <span className="info-key">{k}</span>
                      <span className="info-val">{v}</span>
                    </div>
                  ))}
                </div>
                <RecordForm initial={selectedPlot} onSave={handleQuickUpdate} loading={loading} />
              </div>
            )}
          </Modal>
        )}
      </div>
    </div>
  )
}
