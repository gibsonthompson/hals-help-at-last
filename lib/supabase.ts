// Server-only Supabase access through the REST API (no extra dependency).
// Env vars (Vercel > Settings > Environment Variables):
//   SUPABASE_URL                the shared project URL
//   SUPABASE_SERVICE_ROLE_KEY   service role key (server only, never exposed to the browser)
// Tables: hal_leads, hal_site_events (RLS on, no public policies).


const url = () => process.env.SUPABASE_URL;
const key = () => process.env.SUPABASE_SERVICE_ROLE_KEY;
export const dbConfigured = () => Boolean(url() && key());

function headers(extra: Record<string, string> = {}) {
  return { apikey: key()!, Authorization: `Bearer ${key()}`, 'Content-Type': 'application/json', ...extra };
}

export async function dbInsert(table: string, row: Record<string, unknown>) {
  if (!dbConfigured()) return { ok: false, error: 'not_configured' as const };
  try {
    const r = await fetch(`${url()}/rest/v1/${table}`, { method: 'POST', headers: headers({ Prefer: 'return=minimal' }), body: JSON.stringify(row), cache: 'no-store' });
    if (!r.ok) {
      console.error(`[db] insert ${table} failed: HTTP ${r.status} ${await r.text().catch(() => '')}`);
      return { ok: false, error: 'insert_failed' as const };
    }
    return { ok: true };
  } catch (e) {
    console.error(`[db] insert ${table} threw:`, (e as Error).message);
    return { ok: false, error: 'insert_failed' as const };
  }
}

export async function dbSelect<T>(table: string, query: string): Promise<T[]> {
  if (!dbConfigured()) return [];
  try {
    const r = await fetch(`${url()}/rest/v1/${table}?${query}`, { headers: headers(), cache: 'no-store' });
    if (!r.ok) {
      console.error(`[db] select ${table} failed: HTTP ${r.status}`);
      return [];
    }
    return (await r.json()) as T[];
  } catch {
    return [];
  }
}

export async function dbUpdate(table: string, match: string, patch: Record<string, unknown>) {
  if (!dbConfigured()) return { ok: false };
  const r = await fetch(`${url()}/rest/v1/${table}?${match}`, { method: 'PATCH', headers: headers({ Prefer: 'return=minimal' }), body: JSON.stringify(patch), cache: 'no-store' });
  return { ok: r.ok };
}
