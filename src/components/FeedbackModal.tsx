import { useEffect } from 'react';
import { X } from 'lucide-react';

type FeedbackApp = {
  name: string;
  image: string;
  alt: string;
  googlePlayUrl: string;
  surveyUrl: string;
};

type FeedbackModalProps = {
  apps: FeedbackApp[];
  open: boolean;
  onClose: () => void;
};

export default function FeedbackModal({ apps, open, onClose }: FeedbackModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="vote-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Leave feedback"
    >
      <div className="vote-modal feedback-modal" onClick={(event) => event.stopPropagation()}>
        <button className="vote-modal-close" onClick={onClose} type="button" aria-label="Close">
          <X size={16} strokeWidth={2} />
        </button>
        <div className="feedback-modal-header">
          <h2>Share your feedback</h2>
          <p>Support the apps you use or help make them even better.</p>
        </div>
        <div className="feedback-grid">
          {apps.map((app) => (
            <article className="feedback-card" key={app.name}>
              <img alt={app.alt} src={`${import.meta.env.BASE_URL}${app.image}`} />
              <div className="feedback-card-body">
                <h3>{app.name}</h3>
                <a className="feedback-card-link" href={app.googlePlayUrl} rel="noreferrer" target="_blank">
                  Leave a 5 star review on Google Play
                </a>
                <a className="feedback-card-link" href={app.surveyUrl} rel="noreferrer" target="_blank">
                  Take a 5 minute feedback survey
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
