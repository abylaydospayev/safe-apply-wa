import { createClient } from '@supabase/supabase-js';

// Server-side Supabase client using the service role key, for anonymous analytics only.
// Required env vars:
// - SUPABASE_URL
// - SUPABASE_SERVICE_ROLE_KEY
const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    persistSession: false,
  },
});

export async function logScreening(params: {
  zipCode: string | null;
  householdSize: number;
  incomeBracket: string;
  eligiblePrograms: string[];
}) {
  const { zipCode, householdSize, incomeBracket, eligiblePrograms } = params;

  try {
    const { error } = await supabase.from('screenings').insert({
      zip_code: zipCode,
      household_size: householdSize,
      income_bracket: incomeBracket,
      eligible_programs: eligiblePrograms,
    });

    if (error) {
      console.error('[analytics] Failed to log screening', error);
    }
  } catch (err) {
    console.error('[analytics] Failed to log screening', err);
  }
}

export async function getFamiliesHelpedThisWeek() {
  // "This week" = last 7 days, with at least one eligible program
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();

  const { count, error } = await supabase
    .from('screenings')
    .select('*', { count: 'exact', head: true })
    .gte('created_at', sevenDaysAgo)
    .overlaps('eligible_programs', ['snap', 'apple_health']);

  if (error) {
    console.error('[analytics] Failed to fetch families helped', error);
    return 0;
  }

  return count ?? 0;
}




