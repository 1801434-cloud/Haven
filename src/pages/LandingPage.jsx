import { useState, useEffect } from 'react'

export default function LandingPage({ onLogin }) {
  const [scrolled,      setScrolled]      = useState(false)
  const [activeFeature, setActiveFeature] = useState(0)
  const [counters,      setCounters]      = useState({ plots: 0, families: 0, years: 0, sections: 0 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const targets = { plots: 500, families: 320, years: 15, sections: 5 }
    const steps = 60; let count = 0
    const timer = setInterval(() => {
      count++
      const ease = 1 - Math.pow(1 - count / steps, 3)
      setCounters({
        plots:    Math.floor(targets.plots    * ease),
        families: Math.floor(targets.families * ease),
        years:    Math.floor(targets.years    * ease),
        sections: Math.floor(targets.sections * ease),
      })
      if (count >= steps) clearInterval(timer)
    }, 2000 / steps)
    return () => clearInterval(timer)
  }, [])

  const features = [
    { icon: '🗺️', title: 'Interactive Plot Map',   desc: 'Navigate a real-time color-coded grid of all cemetery sections. Click any plot to instantly view occupancy, burial details, and ownership records.' },
    { icon: '🔍', title: 'Grave Locator',           desc: 'Search by name, plot ID, or owner. Results load instantly with complete burial records and a 360° panoramic view of the plot location.' },
    { icon: '🌐', title: '360° Panorama View',      desc: 'Powered by Pannellum.js, families can virtually visit grave sites with immersive equirectangular panoramas — anytime, from anywhere.' },
    { icon: '📋', title: 'Record Management',       desc: 'Maintain accurate digital burial records with deceased info, dates, lot type, owner details, and notes — all stored securely in the cloud.' },
    { icon: '📊', title: 'Analytics & Reports',     desc: 'Generate occupancy summaries by section and lot type. Print administrative reports for audits and operational planning.' },
    { icon: '🔒', title: 'Role-Based Access',       desc: 'Separate portals for Administrators (full CRUD) and Visitors (read-only grave search). All data protected via Supabase Row Level Security.' },
  ]

  return (
    <div className="landing">
      {/* Navbar */}
      <nav className={`land-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="land-nav-inner">
          <div className="land-logo">
            <div className="land-logo-cross">✟</div>
            <div>
              <div className="land-logo-name">Haven of Infinity</div>
              <div className="land-logo-sub">Memorial Garden</div>
            </div>
          </div>
          <div className="land-nav-links">
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="land-nav-actions">
            <button className="btn btn-outline btn-sm" onClick={() => onLogin('user')}>Visitor Portal</button>
            <button className="btn btn-primary btn-sm" onClick={() => onLogin('admin')}>Admin Login</button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orb hero-orb1" />
          <div className="hero-orb hero-orb2" />
          <div className="hero-orb hero-orb3" />
          <div className="hero-grid-overlay" />
        </div>
        <div className="hero-content">
          <div className="hero-eyebrow">
            <div className="hero-eyebrow-dot" />
            Lipa City, Batangas, Philippines
          </div>
          <h1 className="hero-title">Haven of Infinity<br /><em>Memorial Garden</em></h1>
          <p className="hero-subtitle">
            A dignified cloud-based Cemetery Management System with integrated grave locator,
            360° plot views, and real-time record management — honoring every life with precision and care.
          </p>
          <div className="hero-actions">
            <button className="btn-hero-primary"   onClick={() => onLogin('user')}>  <span>🔍</span> Find a Grave</button>
            <button className="btn-hero-secondary" onClick={() => onLogin('admin')}> <span>🏛️</span> Staff Login</button>
          </div>
          <div className="hero-scroll-hint">
            <div className="scroll-line" />
            <span>Scroll to explore</span>
          </div>
        </div>
        <div className="hero-float hero-float1">
          <div className="float-icon">✟</div>
          <div className="float-text">
            <div className="float-name">Section A – Row 3</div>
            <div className="float-sub">Plot occupied · Burial 2021</div>
          </div>
        </div>
        <div className="hero-float hero-float2">
          <div className="float-icon">🌐</div>
          <div className="float-text">
            <div className="float-name">360° View Ready</div>
            <div className="float-sub">Panorama available</div>
          </div>
        </div>
        <div className="hero-float hero-float3">
          <div className="float-icon">📋</div>
          <div className="float-text">
            <div className="float-name">500+ Records</div>
            <div className="float-sub">Cloud-synced · Supabase</div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="land-stats">
        {[
          { val: counters.plots,    suffix: '+',    label: 'Total Plots' },
          { val: counters.families, suffix: '+',    label: 'Families Served' },
          { val: counters.years,    suffix: ' yrs', label: 'In Service' },
          { val: counters.sections, suffix: '',     label: 'Cemetery Sections' },
        ].map((s, i) => (
          <div className="land-stat" key={i}>
            <div className="land-stat-val">{s.val}{s.suffix}</div>
            <div className="land-stat-label">{s.label}</div>
          </div>
        ))}
      </section>

      {/* Features */}
      <section className="land-features" id="features">
        <div className="land-section-header">
          <div className="land-section-tag">System Features</div>
          <h2 className="land-section-title">Everything you need to manage<br />a modern memorial garden</h2>
        </div>
        <div className="features-layout">
          <div className="features-list">
            {features.map((f, i) => (
              <div key={i} className={`feature-item ${activeFeature === i ? 'active' : ''}`} onClick={() => setActiveFeature(i)}>
                <div className="feature-item-icon">{f.icon}</div>
                <div>
                  <div className="feature-item-title">{f.title}</div>
                  {activeFeature === i && <div className="feature-item-desc">{f.desc}</div>}
                </div>
                <div className="feature-item-arrow">{activeFeature === i ? '▼' : '▶'}</div>
              </div>
            ))}
          </div>
          <div className="features-preview">
            <div className="feature-preview-card">
              <div className="fp-icon">{features[activeFeature].icon}</div>
              <h3 className="fp-title">{features[activeFeature].title}</h3>
              <p className="fp-desc">{features[activeFeature].desc}</p>
              <div className="fp-tag">Haven of Infinity CMS</div>
            </div>
            <div className="fp-deco-cross">✟</div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="land-about" id="about">
        <div className="about-grid">
          <div className="about-visual">
            <div className="about-cross-big">✟</div>
            <div className="about-badge">Est. 2010</div>
          </div>
          <div className="about-text">
            <div className="land-section-tag">About the System</div>
            <h2 className="land-section-title" style={{ textAlign: 'left', maxWidth: 'none' }}>
              Honoring memories with<br />modern technology
            </h2>
            <p className="about-para">
              The Haven of Infinity Cemetery Management System was developed to modernize the operations
              of Haven of Infinity Memorial Garden in Lipa City, Batangas. Built with React, Supabase,
              and Pannellum.js, the system replaces manual record-keeping with a secure, cloud-based platform.
            </p>
            <p className="about-para">
              Families can search for their loved ones' resting places, view burial details, and experience
              an immersive 360° panorama of the plot — bringing peace of mind no matter where they are.
            </p>
            <div className="about-chips">
              <span className="about-chip">☁️ Cloud-Based</span>
              <span className="about-chip">🔒 Secure</span>
              <span className="about-chip">📱 Web Access</span>
              <span className="about-chip">🌐 360° View</span>
            </div>
          </div>
        </div>
      </section>

      {/* Portals */}
      <section className="land-portals" id="contact">
        <div className="land-section-header">
          <div className="land-section-tag">Access Portals</div>
          <h2 className="land-section-title">Choose your portal</h2>
        </div>
        <div className="portals-grid">
          <div className="portal-card portal-user">
            <div className="portal-icon">👥</div>
            <h3>Visitor / Family Portal</h3>
            <p>Search for buried loved ones, view plot details, and explore 360° panoramic views of grave sites.</p>
            <ul className="portal-list">
              <li>✓ Search graves by name or plot ID</li>
              <li>✓ View burial records</li>
              <li>✓ 360° panorama viewer</li>
              <li>✗ Cannot edit records</li>
            </ul>
            <button className="btn btn-outline" style={{ width: '100%', marginTop: 'auto' }} onClick={() => onLogin('user')}>
              Enter Visitor Portal →
            </button>
          </div>
          <div className="portal-card portal-admin">
            <div className="portal-badge-top">Staff Only</div>
            <div className="portal-icon">🏛️</div>
            <h3>Administrator Portal</h3>
            <p>Full access to manage burial records, plot maps, reports, and all system settings.</p>
            <ul className="portal-list">
              <li>✓ Full record management</li>
              <li>✓ Interactive plot map</li>
              <li>✓ Reports & analytics</li>
              <li>✓ System settings</li>
            </ul>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: 'auto' }} onClick={() => onLogin('admin')}>
              Admin Login →
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="land-footer">
        <div className="footer-cross">✟</div>
        <div className="footer-name">Haven of Infinity Memorial Garden</div>
        <div className="footer-loc">Lipa City, Batangas, Philippines</div>
        <div className="footer-line" />
        <div className="footer-copy">© 2025 Haven of Infinity · Cemetery Management System v1.0</div>
      </footer>
    </div>
  )
}
