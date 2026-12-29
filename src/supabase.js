import { createClient } from '@supabase/supabase-js'

// The publishable key is made for website code. Database rules protect the data.
// Never put the secret or service_role key here.
export const supabase = createClient(
  'https://wuuyhtwmyhdamslkwvcj.supabase.co',
  'sb_publishable_9MgEyJphaNMm-NUvzXJmKw_VsMSXWAi',
)
