import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.50.4';

export type AdminCheck = { ok: true; internal: boolean } | { ok: false; status: number; error: string };

// Server-side gate for admin-only functions: the caller's own token must belong to an
// admin or super admin (user_roles), never just any signed-in account or the public key.
// `allowServiceRole` additionally accepts trusted calls from other server functions.
export async function requireAdmin(req: Request, options: { allowServiceRole?: boolean } = {}): Promise<AdminCheck> {
  const url = Deno.env.get('SUPABASE_URL');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '').trim();
  if (!url || !anonKey) return { ok: false, status: 503, error: 'Service is not configured' };
  if (!token) return { ok: false, status: 401, error: 'Sign-in required' };
  if (options.allowServiceRole && serviceKey && token === serviceKey) return { ok: true, internal: true };
  const caller = createClient(url, anonKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false },
  });
  const { data: { user }, error } = await caller.auth.getUser(token);
  if (error || !user) return { ok: false, status: 401, error: 'Sign-in required' };
  const { data: admin, error: roleError } = await caller.rpc('is_admin_new');
  if (roleError || admin !== true) return { ok: false, status: 403, error: 'Administrator access required' };
  return { ok: true, internal: false };
}

export function adminDenied(check: { status: number; error: string }, corsHeaders: Record<string, string>): Response {
  return new Response(JSON.stringify({ error: check.error }), {
    status: check.status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}
