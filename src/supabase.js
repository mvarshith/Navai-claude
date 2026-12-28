import { createClient } from '@supabase/supabase-js'

// The publishable key is made for website code. Database rules protect the data.
// Never put the secret or service_role key here.
export const supabase = createClient(
  'https://wuuyhtwmyhdamslkwvcj.supabase.co',
  'sb_publishable_9MgEyJphaNMm-NUvzXJmKw_VsMSXWAi',
)

// false: visitors can send forms without logging in. true: they must log in first
export const REQUIRE_LOGIN = false
