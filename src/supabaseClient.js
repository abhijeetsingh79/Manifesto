import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

// true only when .env is filled in (used to show a helpful message if not)
export const isConfigured = Boolean(url && key)

// placeholders keep the app from crashing when .env is missing
export const supabase = createClient(
  url || 'https://placeholder.supabase.co',
  key || 'placeholder-key'
)
