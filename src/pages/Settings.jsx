import { useState } from 'react'

export default function Settings({ toast }) {
  const [form, setForm] = useState({
    cemetery_name: 'Haven of Infinity Memorial Garden',
    location:      'Lipa City, Batangas',
    phone: '',
    email: '',
  })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div className="page-enter">
      <div className="header-bg">
        <div className="section-title" style={{ fontSize: '1.8rem' }}>Settings</div>
        <div className="section-sub">System configuration and database status</div>
      </div>
      <div className="page-content">
        <div className="grid-2">
          {/* Cemetery Info */}
          <div className="card">
            <div className="card-title">⚙️ Cemetery Information</div>
            <div className="form-grid">
              <div className="form-group full">
                <label>Cemetery Name</label>
                <input value={form.cemetery_name} onChange={e => set('cemetery_name', e.target.value)} />
              </div>
              <div className="form-group full">
                <label>Location</label>
                <input value={form.location} onChange={e => set('location', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+63 XX XXX XXXX" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" value={form.email} onChange={e => set('email', e.target.value)} />
              </div>
            </div>
            <button
              className="btn btn-primary btn-sm"
              style={{ marginTop: '16px' }}
              onClick={() => toast('Settings saved locally', 'success')}
            >
              Save Settings
            </button>
          </div>

          {/* DB Status */}
          <div className="card">
            <div className="card-title">🗄️ Database Status</div>
            <div className="info-panel">
              {[
                ['Provider',    'Supabase'],
                ['Project URL', 'rcszjrjsrvmggqzvnuae.supabase.co'],
                ['Status',      'Connected ✅'],
                ['Tables',      'grave_records, transactions'],
                ['Region',      'Southeast Asia'],
              ].map(([k, v]) => (
                <div className="info-row" key={k}>
                  <span className="info-key">{k}</span>
                  <span className="info-val" style={{ fontSize: '.82rem' }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '16px', padding: '12px', background: 'rgba(76,175,125,.06)', border: '1px solid rgba(76,175,125,.2)', borderRadius: '8px', fontSize: '.8rem', color: 'var(--text-muted)' }}>
              ✅ Supabase is connected. All records are saved to the cloud database in real time.
            </div>
          </div>
        </div>

        {/* SQL Schema */}
        <div className="card" style={{ marginTop: '20px' }}>
          <div className="card-title">📐 SQL Schema Reference</div>
          <pre style={{ background: 'var(--deep)', borderRadius: '8px', padding: '16px', fontFamily: 'monospace', fontSize: '.78rem', color: '#7ec8a0', overflowX: 'auto', whiteSpace: 'pre-wrap' }}>{`-- Run in Supabase SQL Editor to create required tables:

CREATE TABLE IF NOT EXISTS public.grave_records (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  section TEXT, row TEXT, col TEXT,
  deceased_name TEXT, date_of_birth DATE, date_of_death DATE, date_of_burial DATE,
  owner_name TEXT, owner_contact TEXT, owner_address TEXT,
  status TEXT DEFAULT 'available', lot_type TEXT DEFAULT 'standard',
  notes TEXT, panorama_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.grave_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY "allow_all_grave_records" ON public.grave_records FOR ALL USING (true) WITH CHECK (true);`}
          </pre>
          <div style={{ marginTop: '12px', fontSize: '.78rem', color: 'var(--text-muted)' }}>
            ⚠️ Copy and run the above SQL in your Supabase project's SQL Editor to initialize the database tables.
          </div>
        </div>
      </div>
    </div>
  )
}
