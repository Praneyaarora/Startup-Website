import { useEffect, useRef, useState, type FormEvent } from 'react';
import { X, CalendarClock, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { CONTACT_SERVICES } from '../../data/services';
import { submitEnquiry, type SubmitResult } from '../../services/submitEnquiry';
import { Button } from '../ui/Button';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Booking *request* — there is no calendar integration, so we never show invented
 * availability. Visitors suggest times; the team confirms manually.
 */
export function BookingDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [v, setV] = useState({ fullName: '', email: '', service: '', preferredTimes: '' });
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<'idle' | 'busy' | 'done' | 'error'>('idle');
  const [res, setRes] = useState<SubmitResult | null>(null);
  const [errMsg, setErrMsg] = useState('');
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const errs = {
    fullName: v.fullName.trim().length < 2 ? 'Please enter your name.' : '',
    email: !EMAIL_RE.test(v.email.trim()) ? 'Please enter a valid email address.' : '',
    preferredTimes: v.preferredTimes.trim().length < 4 ? 'Suggest a few days or times that suit you.' : '',
  };
  const bad = Object.values(errs).some(Boolean);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (bad) return;
    setStatus('busy');
    setErrMsg('');
    try {
      const r = await submitEnquiry({ kind: 'booking', ...v, timezone: tz, contactMethod: 'Video call' });
      setRes(r);
      setStatus('done');
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : 'Could not send request. Please try again.');
      setStatus('error');
    }
  };

  return (
    <dialog ref={ref} className="dialog" onClose={onClose} aria-labelledby="booking-title" onClick={(e) => e.target === ref.current && onClose()}>
      <div className="dialog__inner">
        <button className="dialog__close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>
        {status === 'done' && res ? (
          <div className="form-success">
            <CheckCircle2 size={34} strokeWidth={1.5} />
            <h3>Request {res.mode === 'local' ? 'saved' : 'received'}.</h3>
            <p>
              {res.mode === 'local'
                ? 'Your request was saved locally in this browser. You can also reach our team directly by call or WhatsApp on the Contact page.'
                : 'We’ll reply by email to confirm a time that works. Nothing has been booked automatically.'}
            </p>
            <Button variant="ghost" arrow={false} onClick={onClose}>
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="form">
            <CalendarClock size={26} strokeWidth={1.5} className="dialog__icon" />
            <h2 id="booking-title" className="dialog__title">
              Request a discussion
            </h2>
            <p className="muted">
              Suggest a few times that work for you and we&apos;ll confirm by email. Times are in your timezone ({tz}).
            </p>
            <div className={`field ${tried && errs.fullName ? 'has-error' : ''}`}>
              <label htmlFor="bk-name">Name *</label>
              <input id="bk-name" autoComplete="name" value={v.fullName} onChange={(e) => setV({ ...v, fullName: e.target.value })} aria-invalid={tried && !!errs.fullName} aria-describedby="bk-name-err" />
              <span id="bk-name-err" className="field__error">{tried && errs.fullName}</span>
            </div>
            <div className={`field ${tried && errs.email ? 'has-error' : ''}`}>
              <label htmlFor="bk-email">Email *</label>
              <input id="bk-email" type="email" autoComplete="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} aria-invalid={tried && !!errs.email} aria-describedby="bk-email-err" />
              <span id="bk-email-err" className="field__error">{tried && errs.email}</span>
            </div>
            <div className="field">
              <label htmlFor="bk-service">Topic</label>
              <select id="bk-service" value={v.service} onChange={(e) => setV({ ...v, service: e.target.value })}>
                <option value="">General discussion</option>
                {CONTACT_SERVICES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className={`field ${tried && errs.preferredTimes ? 'has-error' : ''}`}>
              <label htmlFor="bk-times">Preferred days &amp; times *</label>
              <textarea id="bk-times" rows={3} placeholder="e.g. Tue or Thu afternoon, or any weekday after 5 PM" value={v.preferredTimes} onChange={(e) => setV({ ...v, preferredTimes: e.target.value })} aria-invalid={tried && !!errs.preferredTimes} aria-describedby="bk-times-err" />
              <span id="bk-times-err" className="field__error">{tried && errs.preferredTimes}</span>
            </div>
            {status === 'error' && (
              <p className="form__error" role="alert">
                <AlertCircle size={16} /> {errMsg}
              </p>
            )}
            <Button type="submit" disabled={status === 'busy'}>
              {status === 'busy' ? (
                <span className="btn__loading">
                  <Loader2 size={16} className="spin" /> Sending…
                </span>
              ) : (
                'Request discussion'
              )}
            </Button>
          </form>
        )}
      </div>
    </dialog>
  );
}
