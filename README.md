# Haven of Infinity Memorial Garden – CMS

A cloud-based Cemetery Management System built with **React 18 + Vite + Supabase**.

## Tech Stack

| Layer      | Technology            |
|------------|-----------------------|
| Frontend   | React 18 + Vite 5     |
| Database   | Supabase (PostgreSQL) |
| 360° Viewer | Pannellum.js 2.5.6   |
| Fonts      | Cormorant Garamond, Jost (Google Fonts) |

---

## Project Structure

```
haven-cms/
├── index.html               # Vite entry + Pannellum CDN
├── vite.config.js
├── package.json
├── .env.local               # Supabase credentials (gitignored)
└── src/
    ├── main.jsx             # ReactDOM mount
    ├── App.jsx              # Root component – screen routing & auth state
    ├── styles/
    │   └── index.css        # All CSS (dark theme, gold accents)
    ├── lib/
    │   ├── supabase.js      # Supabase client singleton
    │   ├── db.js            # dbQuery / dbInsert / dbUpdate / dbDelete
    │   └── constants.js     # SECTIONS, ROWS, COLS, SAMPLE_360
    ├── hooks/
    │   ├── useRecords.js    # Custom hook for grave_records fetch
    │   └── useToasts.js     # Custom hook for toast notifications
    ├── components/
    │   ├── Toast.jsx        # Toast notification
    │   ├── Modal.jsx        # Reusable modal wrapper
    │   └── RecordForm.jsx   # Shared burial record form
    └── pages/
        ├── LandingPage.jsx  # Public landing page with hero, features, portals
        ├── LoginModal.jsx   # Login modal (admin / visitor)
        ├── VisitorView.jsx  # Read-only visitor portal wrapper
        ├── Dashboard.jsx    # Admin dashboard with stats & charts
        ├── GraveLocator.jsx # Search + Pannellum 360° viewer
        ├── PlotMap.jsx      # Interactive plot grid
        ├── GraveRecords.jsx # Full CRUD table
        ├── Reports.jsx      # Analytics & section summaries
        └── Settings.jsx     # Cemetery info & DB status
```

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

Run this SQL in your **Supabase SQL Editor**:

```sql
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
CREATE POLICY "allow_all_grave_records" ON public.grave_records
  FOR ALL USING (true) WITH CHECK (true);
```

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Login Credentials

| Role          | Username  | Password   |
|---------------|-----------|------------|
| Administrator | `admin`   | `haven2025`|
| Visitor       | `visitor` | `haven123` |

---

## Build for Production

```bash
npm run build
npm run preview
```

---

## Environment Variables

Credentials are already embedded in `src/lib/supabase.js` as fallbacks.
To override them, edit `.env.local`:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```
