import { useState, useEffect, type FormEvent } from 'react';
import { X, Check, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';

type GooglePlayModalProps = {
  appName: string;
  open: boolean;
  onClose: () => void;
};

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export default function GooglePlayModal({ appName, open, onClose }: GooglePlayModalProps) {
  const [email, setEmail] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const emailValid = email.length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const emailError = emailTouched && !emailValid && email.length > 0;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitState('submitting');
    setErrorMsg('');

    if (!emailValid) {
      setSubmitState('idle');
      setEmailTouched(true);
      return;
    }

    try {
      const { error } = await supabase.from('google_play_waitlist').insert({
        app_name: appName,
        email: email.trim(),
      });

      if (error) throw error;
      setSubmitState('success');
    } catch {
      setErrorMsg('Something went wrong. Please try again.');
      setSubmitState('error');
    }
  }

  function handleClose() {
    if (submitState === 'submitting') return;
    onClose();
  }

  function handleReset() {
    setEmail('');
    setEmailTouched(false);
    setSubmitState('idle');
    setErrorMsg('');
  }

  return (
    <div className="vote-modal-overlay" onClick={handleClose} role="dialog" aria-modal="true" aria-label={`Get notified when ${appName} launches on Google Play`}>
      <div className="vote-modal" onClick={(e) => e.stopPropagation()}>
        <button className="vote-modal-close" onClick={handleClose} type="button" aria-label="Close" disabled={submitState === 'submitting'}>
          <X size={16} strokeWidth={2} />
        </button>

        {submitState === 'success' ? (
          <div className="vote-modal-success">
            <div className="vote-modal-check">
              <Check size={28} strokeWidth={2.5} />
            </div>
            <h2>You're on the list!</h2>
            <p>We'll email you when {appName} goes live on Google Play.</p>
            <button className="vote-modal-done" onClick={handleClose} type="button">
              Done
            </button>
          </div>
        ) : (
          <form className="vote-modal-form" onSubmit={handleSubmit}>
            <h2>{appName} is coming soon</h2>
            <p className="vote-modal-desc">
              {appName} isn't on Google Play just yet. Add your email and we'll let you know the moment it goes live.
            </p>

            <div className="vote-modal-email-field">
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setEmailTouched(true)}
                required
                aria-label="Email address"
              />
              {emailError && <span className="vote-modal-email-error">Please enter a valid email address.</span>}
              <p className="vote-modal-privacy">
                Your email will only be used to notify you when this app launches on Google Play — nothing else.
              </p>
            </div>

            {submitState === 'error' && <p className="vote-modal-error">{errorMsg}</p>}

            <button className="vote-modal-submit" type="submit" disabled={submitState === 'submitting'}>
              {submitState === 'submitting' ? (
                <>
                  <Loader2 size={14} className="vote-modal-spinner" />
                  Submitting…
                </>
              ) : (
                'Notify me'
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
