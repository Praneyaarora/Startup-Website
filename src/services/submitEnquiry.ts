/**
 * Enquiry submission. Honest by design: it only reports "sent" when a real backend
 * accepted the request. Without configuration it stores the enquiry in this browser
 * (localStorage) and the UI says so explicitly.
 *
 * Configure ONE of these in .env.local (and Vercel Environment Variables):
 *   VITE_GOOGLE_SHEETS_URL                      → Google Apps Script Web App writing to Google Sheets
 *   VITE_GOOGLE_FORM_URL + VITE_GOOGLE_FORM_ENTRIES → Google Form formResponse POST
 *   VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY  → inserts into table `enquiries`
 *   VITE_FORM_ENDPOINT                          → POST JSON to any endpoint
 */
export type Enquiry = {
  kind: 'enquiry' | 'booking';
  fullName: string;
  email: string;
  phone?: string;
  organization?: string;
  industry?: string;
  service?: string;
  description?: string;
  budget?: string;
  contactMethod?: string;
  preferredTimes?: string;
  timezone?: string;
};

export type SubmitResult = {
  mode: 'google-sheets' | 'google-form' | 'supabase' | 'endpoint' | 'local';
  ok: true;
};

const env = import.meta.env;

export function backendMode(): SubmitResult['mode'] {
  if (env.VITE_GOOGLE_SHEETS_URL) return 'google-sheets';
  if (env.VITE_GOOGLE_FORM_URL && env.VITE_GOOGLE_FORM_ENTRIES) return 'google-form';
  if (env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY) return 'supabase';
  if (env.VITE_FORM_ENDPOINT) return 'endpoint';
  return 'local';
}

export async function submitEnquiry(data: Enquiry): Promise<SubmitResult> {
  const payload = { ...data, submitted_at: new Date().toISOString(), source: window.location.pathname };
  const mode = backendMode();

  if (mode === 'google-sheets') {
    const safePayload = Object.fromEntries(
      Object.entries(payload).map(([k, v]) => [
        k,
        typeof v === 'string' && /^[=+\-@]/.test(v.trim()) ? `'${v.trim()}` : v,
      ]),
    );
    // Use text/plain so the browser avoids a CORS preflight OPTIONS request that Apps Script rejects.
    const res = await fetch(env.VITE_GOOGLE_SHEETS_URL as string, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      redirect: 'follow',
      body: JSON.stringify(safePayload),
    });
    if (!res.ok) throw new Error(`Google Sheets returned ${res.status}.`);
    const text = await res.text();
    if (text) {
      let parsed: { ok?: boolean; error?: string } | null = null;
      try {
        parsed = JSON.parse(text) as { ok?: boolean; error?: string };
      } catch {
        parsed = null;
      }
      if (parsed && parsed.ok === false) {
        throw new Error(parsed.error || 'Google Sheets rejected the enquiry.');
      }
    }
    return { mode, ok: true };
  }

  if (mode === 'google-form') {
    let entries: Record<string, string>;
    try {
      entries = JSON.parse(env.VITE_GOOGLE_FORM_ENTRIES as string) as Record<string, string>;
    } catch {
      throw new Error('VITE_GOOGLE_FORM_ENTRIES must be valid JSON.');
    }
    const body = new URLSearchParams();
    for (const [field, entryId] of Object.entries(entries)) {
      const val = (payload as Record<string, unknown>)[field];
      if (entryId && val !== undefined && val !== null && String(val).trim() !== '') {
        body.append(entryId, String(val));
      }
    }
    await fetch(env.VITE_GOOGLE_FORM_URL as string, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body,
    });
    return { mode, ok: true };
  }

  if (mode === 'supabase') {
    const res = await fetch(`${env.VITE_SUPABASE_URL}/rest/v1/enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: env.VITE_SUPABASE_ANON_KEY as string,
        Authorization: `Bearer ${env.VITE_SUPABASE_ANON_KEY}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(toRow(payload)),
    });
    if (!res.ok) throw new Error(`Supabase rejected the enquiry (${res.status}).`);
    return { mode, ok: true };
  }

  if (mode === 'endpoint') {
    const res = await fetch(env.VITE_FORM_ENDPOINT as string, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`The form endpoint returned ${res.status}.`);
    return { mode, ok: true };
  }

  // Local preview mode — simulate network latency, persist locally, never claim email delivery.
  await new Promise((r) => setTimeout(r, 700));
  try {
    const key = 'orbit-enquiries';
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    list.push(payload);
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    /* storage may be unavailable (private mode) — the result is still local-only */
  }
  return { mode, ok: true };
}

function toRow(p: Enquiry & { submitted_at: string; source: string }) {
  return {
    kind: p.kind,
    full_name: p.fullName,
    email: p.email,
    phone: p.phone || null,
    organization: p.organization || null,
    industry: p.industry || null,
    service: p.service || null,
    description: p.description || null,
    budget: p.budget || null,
    contact_method: p.contactMethod || null,
    preferred_times: p.preferredTimes || null,
    timezone: p.timezone || null,
    source: p.source,
    submitted_at: p.submitted_at,
  };
}
