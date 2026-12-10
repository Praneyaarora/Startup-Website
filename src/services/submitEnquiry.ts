/**
 * Enquiry submission. Honest by design: it only reports "sent" when a real backend
 * accepted the request. Without configuration it stores the enquiry in this browser
 * (localStorage) and the UI says so explicitly.
 *
 * Configure ONE of these in .env.local:
 *   VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY  → inserts into table `enquiries`
 *   VITE_FORM_ENDPOINT                         → POST JSON to any endpoint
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

export type SubmitResult = { mode: 'supabase' | 'endpoint' | 'local'; ok: true };

const env = import.meta.env;

export function backendMode(): SubmitResult['mode'] {
  if (env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY) return 'supabase';
  if (env.VITE_FORM_ENDPOINT) return 'endpoint';
  return 'local';
}

export async function submitEnquiry(data: Enquiry): Promise<SubmitResult> {
  const payload = { ...data, submitted_at: new Date().toISOString(), source: window.location.pathname };
  const mode = backendMode();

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
