import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// Add the NEW Philani Valley Mall Supabase project URL and anon/publishable key here.
// Do not reuse credentials from another mall or place a service-role key in this file.
const SUPABASE_URL = 'https://czsuaruigfjtnthmmowf.supabase.co';
const SUPABASE_KEY = 'sb_publishable_CMqW52-ciHBg9Oy8NijaQQ_laAsXZsX';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true, flowType: 'implicit' }
});
