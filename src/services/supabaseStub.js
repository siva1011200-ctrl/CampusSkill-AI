/**
 * Phase 2 Supabase Integration Foundation.
 *
 * SECURITY GUIDELINES:
 * 1. NEVER place a Supabase service_role key in frontend code.
 * 2. Only VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY belong in browser env vars,
 *    protected by PostgreSQL Row Level Security (RLS).
 */

export function getSupabaseConfigStatus() {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  const isConfigured = Boolean(url && anonKey);

  return {
    isConfigured,
    mode: isConfigured ? 'supabase-ready' : 'local-prototype',
    tables: [
      'colleges',
      'branches',
      'students',
      'student_progress',
      'learning_activities',
      'quiz_attempts',
      'learning_resources',
    ],
  };
}
