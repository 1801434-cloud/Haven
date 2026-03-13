import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL  || 'https://rcszjrjsrvmggqzvnuae.supabase.co'
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJjc3pqcmpzcnZtZ2dxenZudWFlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxMDg3MTQsImV4cCI6MjA4ODY4NDcxNH0.PX66ul4a_LTjzEvTb82C3F3Witr7sNgYvpJrJITqT80'

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)
