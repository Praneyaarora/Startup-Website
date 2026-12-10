import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { CONTACT_SERVICES } from '../../data/services';
import { INDUSTRIES } from '../../data/industries';
import { submitEnquiry, type SubmitResult } from '../../services/submitEnquiry';
import { Button } from '../ui/Button';

export const INDUSTRY_OPTIONS = [...INDUSTRIES.filter((i) => i.id !== 'other').map((i) => i.name), 'Education', 'Other'];
const BUDGETS = ['Under ₹50,000', '₹50,000 – ₹2 lakh', '₹2 lakh – ₹5 lakh', '₹5 lakh+', 'Not sure yet'];
const METHODS = ['Email', 'Phone call', 'WhatsApp', 'Video call'];

type Values = {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  industry: string;
  service: string;
  description: string;
  budget: string;
  contactMethod: string;
};
type Errors = Partial<Record<keyof Values, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.fullName.trim().length < 2) e.fullName = 'Please enter your full name.';
  if (!v.email.trim()) e.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'That email address doesn’t look right — e.g. name@company.com.';
  if (v.phone.trim()) {
    const digits = v.phone.replace(/\D/g, '');
    if (!/^[+\d\s()-]+$/.test(v.phone) || digits.length < 7 || digits.length > 15)
      e.phone = 'Enter a valid phone number (7–15 digits), or leave it empty.';
  }
  if (!v.organization.trim()) e.organization = 'Please tell us your business or organization.';
  if (!v.industry) e.industry = 'Please choose an industry.';
  if (!v.service) e.service = 'Please choose the service you need.';
  if (v.description.trim().length < 20)
    e.description = 'Please describe your project in at least 20 characters.';
  if (!v.contactMethod) e.contactMethod = 'Please choose how you’d like us to contact you.';
  return e;
}

type Props = { initialService?: string; initialIndustry?: string };

export function ContactForm({ initialService = '', initialIndustry = '' }: Props) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    industry: initialIndustry,
    service: initialService,
    description: '',
    budget: '',
    contactMethod: 'Email',
  });
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [submitError, setSubmitError] = useState('');
  const [highlight, setHighlight] = useState(Boolean(initialService));

  // Service pre-selected from a homepage card / project page.
  useEffect(() => {
    if (initialService) {
      setValues((v) => ({ ...v, service: initialService }));
      setHighlight(true);
      const t = setTimeout(() => setHighlight(false), 2200);
      return () => clearTimeout(t);
    }
  }, [initialService]);
  useEffect(() => {
    if (initialIndustry) setValues((v) => ({ ...v, industry: initialIndustry }));
  }, [initialIndustry]);

  const errors = validate(values);
  const show = (k: keyof Values) => (touched[k] ? errors[k] : undefined);
  const set = (k: keyof Values) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [k]: e.target.value }));
  const blur = (k: keyof Values) => () => setTouched((t) => ({ ...t, [k]: true }));
  const fid = (k: string) => `${uid}-${k}`;
  const describe = (k: keyof Values, hint = false) =>
    [show(k) ? `${fid(k)}-err` : '', hint ? `${fid(k)}-hint` : ''].filter(Boolean).join(' ') || undefined;

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    const all = Object.keys(values).reduce((a, k) => ({ ...a, [k]: true }), {});
    setTouched(all);
    const errs = validate(values);
    const first = Object.keys(errs)[0];
    if (first) {
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
      el?.focus();
      return;
    }
    setStatus('submitting');
    setSubmitError('');
    try {
      const r = await submitEnquiry({ kind: 'enquiry', ...values });
      setResult(r);
      setStatus('success');
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('error');
    }
  };

  if (status === 'success' && result) {
    return (
      <div className="form-success" role="status" aria-live="polite" tabIndex={-1} ref={(el) => el?.focus()}>
        <CheckCircle2 size={36} strokeWidth={1.5} />
        <h3>Thank you, {values.fullName.split(' ')[0]}.</h3>
        {result.mode === 'local' ? (
          <>
            <p>
              Your enquiry has been <strong>saved in this browser only</strong>. This website is running in preview
              mode and is not yet connected to an email service or database, so no message has been sent.
            </p>
            <p className="muted small">
              Site owners: connect Supabase or a form endpoint in <code>.env.local</code> (see README → Backend) to
              receive enquiries.
            </p>
          </>
        ) : (
          <p>
            Your enquiry about <strong>{values.service}</strong> has been received. We&apos;ll get back to you by{' '}
            {values.contactMethod.toLowerCase()} at the details you provided.
          </p>
        )}
        <Button
          variant="ghost"
          arrow={false}
          onClick={() => {
            setStatus('idle');
            setTouched({});
            setValues((v) => ({ ...v, description: '' }));
          }}
        >
          Send another enquiry
        </Button>
      </div>
    );
  }

  const field = (k: keyof Values) => `field ${show(k) ? 'has-error' : ''} ${values[k] ? 'has-value' : ''}`;

  return (
    <form ref={formRef} className="form" noValidate onSubmit={onSubmit} aria-describedby={`${uid}-req`}>
      <p id={`${uid}-req`} className="form__req muted">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>
      <div className="form__grid">
        <div className={field('fullName')}>
          <label htmlFor={fid('fullName')}>Full name *</label>
          <input id={fid('fullName')} name="fullName" autoComplete="name" value={values.fullName} onChange={set('fullName')} onBlur={blur('fullName')} aria-invalid={!!show('fullName')} aria-describedby={describe('fullName')} required />
          <FieldError id={`${fid('fullName')}-err`} msg={show('fullName')} />
        </div>
        <div className={field('email')}>
          <label htmlFor={fid('email')}>Email address *</label>
          <input id={fid('email')} name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={set('email')} onBlur={blur('email')} aria-invalid={!!show('email')} aria-describedby={describe('email')} required />
          <FieldError id={`${fid('email')}-err`} msg={show('email')} />
        </div>
        <div className={field('phone')}>
          <label htmlFor={fid('phone')}>
            Phone number <span className="opt">optional</span>
          </label>
          <input id={fid('phone')} name="phone" type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={set('phone')} onBlur={blur('phone')} aria-invalid={!!show('phone')} aria-describedby={describe('phone')} />
          <FieldError id={`${fid('phone')}-err`} msg={show('phone')} />
        </div>
        <div className={field('organization')}>
          <label htmlFor={fid('organization')}>Business / organization *</label>
          <input id={fid('organization')} name="organization" autoComplete="organization" value={values.organization} onChange={set('organization')} onBlur={blur('organization')} aria-invalid={!!show('organization')} aria-describedby={describe('organization')} required />
          <FieldError id={`${fid('organization')}-err`} msg={show('organization')} />
        </div>
        <div className={field('industry')}>
          <label htmlFor={fid('industry')}>Industry *</label>
          <select id={fid('industry')} name="industry" value={values.industry} onChange={set('industry')} onBlur={blur('industry')} aria-invalid={!!show('industry')} aria-describedby={describe('industry')} required>
            <option value="">Select your industry</option>
            {INDUSTRY_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <FieldError id={`${fid('industry')}-err`} msg={show('industry')} />
        </div>
        <div className={`${field('service')} ${highlight ? 'is-prefilled' : ''}`}>
          <label htmlFor={fid('service')}>Service required *</label>
          <select id={fid('service')} name="service" value={values.service} onChange={set('service')} onBlur={blur('service')} aria-invalid={!!show('service')} aria-describedby={describe('service')} required>
            <option value="">Select a service</option>
            {CONTACT_SERVICES.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <FieldError id={`${fid('service')}-err`} msg={show('service')} />
        </div>
        <div className={`${field('description')} field--full`}>
          <label htmlFor={fid('description')}>Project description *</label>
          <textarea id={fid('description')} name="description" rows={5} value={values.description} onChange={set('description')} onBlur={blur('description')} aria-invalid={!!show('description')} aria-describedby={describe('description', true)} placeholder="What does your business do, what are you trying to achieve, and what would a good outcome look like?" required />
          <span id={`${fid('description')}-hint`} className="field__hint">
            {values.description.trim().length} characters · minimum 20
          </span>
          <FieldError id={`${fid('description')}-err`} msg={show('description')} />
        </div>
        <div className={field('budget')}>
          <label htmlFor={fid('budget')}>
            Approximate budget <span className="opt">optional</span>
          </label>
          <select id={fid('budget')} name="budget" value={values.budget} onChange={set('budget')}>
            <option value="">Prefer not to say</option>
            {BUDGETS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <fieldset className={`${field('contactMethod')} field--radios`} aria-describedby={describe('contactMethod')}>
          <legend>Preferred contact method *</legend>
          <div className="radios">
            {METHODS.map((m) => (
              <label key={m} className={`radio ${values.contactMethod === m ? 'is-checked' : ''}`}>
                <input type="radio" name="contactMethod" value={m} checked={values.contactMethod === m} onChange={set('contactMethod')} />
                <span>{m}</span>
              </label>
            ))}
          </div>
          <FieldError id={`${fid('contactMethod')}-err`} msg={show('contactMethod')} />
        </fieldset>
      </div>
      {status === 'error' && (
        <p className="form__error" role="alert">
          <AlertCircle size={16} /> {submitError} Your details are still here — please try again.
        </p>
      )}
      <div className="form__submit">
        <Button type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? (
            <span className="btn__loading">
              <Loader2 size={16} className="spin" /> Sending…
            </span>
          ) : (
            'Send enquiry'
          )}
        </Button>
        <span className="muted small">We use your details only to respond to this enquiry.</span>
      </div>
    </form>
  );
}

function FieldError({ id, msg }: { id: string; msg?: string }) {
  return (
    <span id={id} className="field__error" role={msg ? 'alert' : undefined}>
      {msg}
    </span>
  );
}
