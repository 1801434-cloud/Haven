import { useState } from 'react'
import { SECTIONS, ROWS, COLS } from '../lib/constants'

export default function RecordForm({ initial, onSave, loading }) {
  const [form, setForm] = useState({
    section:        initial?.section        || 'A',
    row:            initial?.row            || '1',
    col:            initial?.col            || '1',
    deceased_name:  initial?.deceased_name  || '',
    date_of_birth:  initial?.date_of_birth  || '',
    date_of_death:  initial?.date_of_death  || '',
    date_of_burial: initial?.date_of_burial || '',
    owner_name:     initial?.owner_name     || '',
    owner_contact:  initial?.owner_contact  || '',
    owner_address:  initial?.owner_address  || '',
    status:         initial?.status         || 'occupied',
    lot_type:       initial?.lot_type       || 'standard',
    notes:          initial?.notes          || '',
    panorama_url:   initial?.panorama_url   || '',
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div>
      <div className="form-grid">
        <div className="form-group">
          <label>Section</label>
          <select value={form.section} onChange={e => set('section', e.target.value)}>
            {SECTIONS.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Row</label>
          <input type="number" min="1" max={ROWS} value={form.row} onChange={e => set('row', e.target.value)} />
        </div>
        <div className="form-group">
          <label>Column</label>
          <input type="number" min="1" max={COLS} value={form.col} onChange={e => set('col', e.target.value)} />
        </div>
        <div className="form-group">
          <label>Status</label>
          <select value={form.status} onChange={e => set('status', e.target.value)}>
            <option value="occupied">Occupied</option>
            <option value="available">Available</option>
            <option value="reserved">Reserved</option>
          </select>
        </div>
        <div className="form-group full">
          <label>Deceased Name</label>
          <input value={form.deceased_name} onChange={e => set('deceased_name', e.target.value)} placeholder="Full name of the deceased" />
        </div>
        <div className="form-group">
          <label>Date of Birth</label>
          <input type="date" value={form.date_of_birth} onChange={e => set('date_of_birth', e.target.value)} />
        </div>
        <div className="form-group">
          <label>Date of Death</label>
          <input type="date" value={form.date_of_death} onChange={e => set('date_of_death', e.target.value)} />
        </div>
        <div className="form-group">
          <label>Date of Burial</label>
          <input type="date" value={form.date_of_burial} onChange={e => set('date_of_burial', e.target.value)} />
        </div>
        <div className="form-group">
          <label>Lot Type</label>
          <select value={form.lot_type} onChange={e => set('lot_type', e.target.value)}>
            <option value="standard">Standard</option>
            <option value="family">Family</option>
            <option value="lawn">Lawn</option>
            <option value="chapel">Chapel</option>
          </select>
        </div>
        <div className="form-group full">
          <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '6px 0' }} />
        </div>
        <div className="form-group full">
          <label>Owner / Next of Kin</label>
          <input value={form.owner_name} onChange={e => set('owner_name', e.target.value)} placeholder="Full name" />
        </div>
        <div className="form-group">
          <label>Contact Number</label>
          <input value={form.owner_contact} onChange={e => set('owner_contact', e.target.value)} placeholder="+63 9XX XXX XXXX" />
        </div>
        <div className="form-group">
          <label>Owner Address</label>
          <input value={form.owner_address} onChange={e => set('owner_address', e.target.value)} placeholder="City, Province" />
        </div>
        <div className="form-group full">
          <label>360° Panorama URL (optional)</label>
          <input value={form.panorama_url} onChange={e => set('panorama_url', e.target.value)} placeholder="https://… (equirectangular image)" />
        </div>
        <div className="form-group full">
          <label>Notes</label>
          <textarea value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Additional notes, service info, etc." />
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
        <button className="btn btn-primary" onClick={() => onSave(form)} disabled={loading}>
          {loading ? <span className="loader" /> : '💾 Save Record'}
        </button>
      </div>
    </div>
  )
}
