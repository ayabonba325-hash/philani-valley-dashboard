import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// Add the NEW Philani Valley Mall Supabase project URL and anon/publishable key here.
// Do not reuse credentials from another mall or place a service-role key in this file.
const SUPABASE_URL = 'YOUR_SUPABASE_PROJECT_URL';
const SUPABASE_KEY = 'YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true, flowType: 'implicit' }
});
