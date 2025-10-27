import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Solo mostrar advertencia en desarrollo, no bloquear la app
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('⚠️ Missing Supabase environment variables. Please create a .env file.')
  console.warn('📝 Create a .env file with:')
  console.warn('   VITE_SUPABASE_URL=your-url')
  console.warn('   VITE_SUPABASE_ANON_KEY=your-key')
}

// Crear un cliente con valores por defecto para evitar errores
const mockUrl = 'https://placeholder.supabase.co'
const mockKey = 'placeholder-key'

export const supabase = createClient(
  supabaseUrl || mockUrl,
  supabaseAnonKey || mockKey
)
