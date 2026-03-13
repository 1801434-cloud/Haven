import { useState } from 'react'
import Modal from '../components/Modal'
import RecordForm from '../components/RecordForm'
import { dbInsert, dbUpdate, dbDelete } from '../lib/db'

export default function GraveRecords({ records, onRefresh, toast }) {
  const [showModal,    setShowModal]    = useState(false)
  const [editRec,      setEditRec]      = useState(null)
  const [search,       setSearch]       = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [loading,      setLoading]      = useState(false)
  const [delConfirm,   setDelConfirm]   = useState(null)

  const filtered = records.filter(r => {
    const q  = search.toLowerCase()
    const ok = r.deceased_name?.toLowerCase().includes(q) ||
               r.section?.toLowerCase().includes(q) ||
               r.owner_name?.toLowerCase().includes(q)
    const st = filterStatus === 'all' || r.status === filterStatus
    return ok && st
  })

  async function handleSave(data) {
    setLoading(true)
    try {
      if (editRec) {
        await dbUpdate('grave_records', editRec.id, data)
        toast('Record updated successfully', 'success')
      } else {
        await dbInsert('grave_records', data)
        toast('Record added successfully', 'success')
      }
      setShowModal(false); setEditRec(null)
      onRefresh()
    } catch (e) {
      toast('Error: ' + e.message, 'error')
    } finally { setLoading(false) }
  }

  async function handleDelete(id) {
    try {
      await dbDelete('grave_records', id)
      toast('Record deleted', 'success')
      setDelConfirm(null)
      onRefresh()
    } catch (e) { toast('Error: ' + e.message, 'error') }
  }

  return (
    <div className="page-enter">
      <div className="header-bg">
        <div className="section-title" style={{ fontSize: '1.8rem' }}>Grave Records</div>
        <div className="section-sub">Manage burial records, lot ownership and status</div>
      </div>
      <div className="page-content">
        <div className="search-bar">
          <input
            placeholder="Search by name, section, owner…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ width: '140px' }}>
            <option value="all">All Status</option>
            <option value="occupied">Occupied</option>
            <option value="available">Available</option>
            <option value="reserved">Reserved</option>
          </select>
          <button className="btn btn-primary" onClick={() => { setEditRec(null); setShowModal(true) }}>
            + New Record
          </button>
        </div>

        <div className="card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Plot ID</th><th>Deceased Name</th><th>Date of Birth</th>
                  <th>Date of Burial</th><th>Owner</th><th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '30px' }}>
                      {records.length === 0 ? 'No records yet. Click "+ New Record" to begin.' : 'No matching records found.'}
                    </td>
                  </tr>
                ) : filtered.map(r => (
                  <tr key={r.id}>
                    <td><code style={{ color: 'var(--gold)', fontSize: '.82rem' }}>{r.section}-{r.row}{r.col}</code></td>
                    <td style={{ fontWeight: 500 }}>{r.deceased_name}</td>
                    <td>{r.date_of_birth  ? new Date(r.date_of_birth).toLocaleDateString()  : '—'}</td>
                    <td>{r.date_of_burial ? new Date(r.date_of_burial).toLocaleDateString() : '—'}</td>
                    <td>{r.owner_name || '—'}</td>
                    <td><span className={`status-pill status-${r.status}`}>{r.status}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button className="btn btn-outline btn-sm" onClick={() => { setEditRec(r); setShowModal(true) }}>Edit</button>
                        <button className="btn btn-danger  btn-sm" onClick={() => setDelConfirm(r.id)}>Del</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {showModal && (
          <Modal title={editRec ? 'Edit Record' : 'New Burial Record'} onClose={() => { setShowModal(false); setEditRec(null) }}>
            <RecordForm initial={editRec} onSave={handleSave} loading={loading} />
          </Modal>
        )}

        {delConfirm && (
          <Modal title="Confirm Delete" onClose={() => setDelConfirm(null)}>
            <p style={{ marginBottom: '20px', color: 'var(--text-muted)' }}>
              Are you sure you want to delete this record? This cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button className="btn btn-outline" onClick={() => setDelConfirm(null)}>Cancel</button>
              <button className="btn btn-danger"  onClick={() => handleDelete(delConfirm)}>Delete</button>
            </div>
          </Modal>
        )}
      </div>
    </div>
  )
}
