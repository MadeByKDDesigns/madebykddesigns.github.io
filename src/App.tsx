import { useState, type FormEvent } from 'react';
import { HashRouter, Link, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { Instagram, Mail, MapPin } from 'lucide-react';
import VoteModal from '@/components/VoteModal';
import GooglePlayModal from '@/components/GooglePlayModal';
import FeedbackModal from '@/components/FeedbackModal';
import { supabase } from '@/lib/supabaseClient';

const navigationItems = [
  { label: 'About', path: '/' },
  { label: 'Apps', path: '/apps' },
  { label: 'Restaurant Week', path: 'https://madebykddesigns.github.io/chicago-restaurant-week/', external: true },
  { label: 'Contact', path: '/contact' },
];

function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" to="/">
        KD Designs
      </Link>
      <nav className="site-nav" aria-label="Main navigation">
        {navigationItems.map((item) => item.external ? (
          <a
            className="nav-link"
            href={item.path}
            key={item.path}
            rel="noreferrer"
            target="_blank"
          >
            {item.label}
          </a>
        ) : (
          <NavLink
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
            end={item.path === '/'}
            key={item.path}
            to={item.path}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <nav className="footer-nav" aria-label="Footer navigation">
        <NavLink className="footer-link" end to="/">About</NavLink>
        <NavLink className="footer-link" to="/apps">Apps</NavLink>
        <NavLink className="footer-link" to="/contact">Contact</NavLink>
      </nav>
      <a
        aria-label="Instagram"
        className="footer-social-link"
        href="https://www.instagram.com/made.by.kd.designs/"
        rel="noreferrer"
        target="_blank"
      >
        <Instagram size={17} strokeWidth={1.8} aria-label="Instagram" />
      </a>
    </footer>
  );
}

function ContactPage() {
  const [formState, setFormState] = useState<
    | { status: 'idle' }
    | { status: 'submitting' }
    | { status: 'error'; message: string }
    | { status: 'success' }
  >({ status: 'idle' });

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setFormState({ status: 'submitting' });

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const { error } = await supabase.from('contact_messages').insert({
        name: String(data.get('name') ?? ''),
        email: String(data.get('email') ?? ''),
        organization: String(data.get('organization') ?? '') || null,
        mission: String(data.get('mission') ?? ''),
      });

      if (error) throw error;
      form.reset();
      setFormState({ status: 'success' });
    } catch {
      setFormState({
        status: 'error',
        message: 'Something went wrong sending your message. Please try again, or email me directly.',
      });
    }
  }

  return (
    <section className="contact-page" id="contact">
      <div className="contact-content">
        <div className="contact-copy">
          <h1>
            Let’s build
            <br />
            something that
            <br />
            <span>matters.</span>
          </h1>
          <p>
            I&apos;d love to hear from, partner with, and support non-profits and mission driven efforts,
            especially in healthcare, education, and immigrants&apos; rights spaces.
          </p>
        </div>

        <div className="contact-card">
          {formState.status === 'success' ? (
            <div className="contact-success" role="status">
              <h2>Message sent.</h2>
              <p>Thanks for reaching out. I’ll be in touch soon.</p>
              <button className="contact-reset" onClick={() => setFormState({ status: 'idle' })} type="button">
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" required type="text" />

              <label htmlFor="email">Email</label>
              <input id="email" name="email" required type="email" />

              <label htmlFor="organization">Organization</label>
              <input id="organization" name="organization" type="text" />

              <label htmlFor="mission">Tell me about your mission</label>
              <textarea id="mission" name="mission" required rows={4} />

              {formState.status === 'error' && (
                <p className="contact-form-error">{formState.message}</p>
              )}

              <button className="contact-submit" disabled={formState.status === 'submitting'} type="submit">
                {formState.status === 'submitting' ? 'Sending…' : 'Send message'}
              </button>

              <p className="contact-email">
                Prefer email? <a href="mailto:madebykddesigns@gmail.com">madebykddesigns@gmail.com</a>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <section className="hero" id="top">
      <div className="portrait-frame">
        <img src={`${import.meta.env.BASE_URL}Profile_Pic.jpg`} alt="Katie smiling in front of the Chicago skyline" />
      </div>
      <h1>Hi, I’m Katie <span>:)</span></h1>
      <p className="role">Jelly-bean-powered indie app creator</p>
      <p className="intro">
        I vibecode small, useful apps from my living room, solo with love (and too many jelly beans)
      </p>

      <div className="details-card">
        <div className="detail-item stacked-detail">
          <MapPin className="detail-icon location-icon" size={23} strokeWidth={1.8} />
          <strong>Chicago</strong>
        </div>
        <Link className="detail-item stacked-detail" to="/apps">
          <div className="stat-number">2</div>
          <strong>Apps shipped</strong>
        </Link>
        <Link className="detail-item email-detail" to="/contact">
          <Mail className="detail-icon email-icon" size={23} strokeWidth={1.8} />
          <strong>Say hi →</strong>
        </Link>
      </div>

      <Link className="primary-action" to="/apps">
        See my apps
      </Link>
    </section>
  );
}

type AppCardData = {
  name: string;
  description: string;
  image: string;
  alt: string;
  googlePlayUrl: string;
  surveyUrl: string;
  comingSoon?: boolean;
};

const appCards: AppCardData[] = [
  {
    alt: 'Restaurant Week app preview showing Chicago restaurant rankings',
    description: 'discover the best Chicago Restaurant Week deals',
    googlePlayUrl: 'https://google.com',
    image: 'images/2._Restaurant_Week.png',
    name: 'Restaurant Week',
    surveyUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfaAnofncqRG9b7MiBk0jlX7UMZQBDKyihgf2kibWfY1LOvOA/viewform?usp=dialog',
  },
  {
    alt: 'Weather Wardrobe app preview showing outfit recommendations',
    description: 'dress for the weather, wherever you are',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=app.rork.weather_wardrobe_fddka32&listing=website',
    image: 'images/1._Weather_Wardrobe.png',
    name: 'Weather Wardrobe',
    surveyUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSd-0_P0_WLw0EnNRxnaF4GPNkn3M9vtHKq7ET64EjLT5aCf-w/viewform?usp=header',
  },
  {
    alt: 'Moodly app preview showing an emotion calendar',
    description: 'check in with yourself and reflect on how you\'ve been feeling',
    googlePlayUrl: 'https://google.com',
    image: 'images/3._Moodly.png',
    name: 'Moodly',
    surveyUrl: 'https://google.com',
    comingSoon: true,
  },
];

function AppPreview({ app }: { app: AppCardData }) {
  return (
    <div className="app-preview">
      <img alt={app.alt} src={`${import.meta.env.BASE_URL}${app.image}`} />
    </div>
  );
}

function AppCard({ app }: { app: AppCardData }) {
  const [voteOpen, setVoteOpen] = useState(false);
  const [playOpen, setPlayOpen] = useState(false);

  return (
    <article className="app-card">
      <AppPreview app={app} />
      <div className="app-card-body">
        <h2>{app.name}</h2>
        <p>{app.description}</p>
        {app.comingSoon ? (
          <button className="store-button" onClick={() => setPlayOpen(true)} type="button"><span aria-hidden="true">▶</span> Coming soon to Google Play</button>
        ) : (
          <a className="store-button" href={app.googlePlayUrl} rel="noreferrer" target="_blank"><span aria-hidden="true">▶</span> Get it on Google Play</a>
        )}
        <button className="vote-button" onClick={() => setVoteOpen(true)} type="button">Vote for iOS</button>
        <a className="survey-link" href={app.surveyUrl} rel="noreferrer" target="_blank">Feedback survey</a>
      </div>
      <VoteModal appName={app.name} open={voteOpen} onClose={() => setVoteOpen(false)} />
      {app.comingSoon && <GooglePlayModal appName={app.name} open={playOpen} onClose={() => setPlayOpen(false)} />}
    </article>
  );
}

function AppsPage() {
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const shippedApps = appCards.filter((app) => !app.comingSoon);

  return (
    <section className="apps-page">
      <div className="apps-heading">
        <h1>My Apps</h1>
      </div>
      <div className="apps-grid">
        {appCards.map((app) => <AppCard app={app} key={app.name} />)}
      </div>
      <div className="apps-support">
        <h2>Enjoying my apps?</h2>
        <a
          className="support-button"
          href="https://venmo.com/code?user_id=2615719522992128747&created=1795552014"
          rel="noreferrer"
          target="_blank"
        >
          <span>Support me on Venmo</span>
          <small>@Made-by-KD-Designs</small>
        </a>
        <p>
          <span>
            Or follow me on{' '}
            <a className="apps-support-link" href="https://www.instagram.com/made.by.kd.designs/" rel="noreferrer" target="_blank">
              Instagram
            </a>
          </span>
          <span>
            or{' '}
            <button className="apps-support-feedback" onClick={() => setFeedbackOpen(true)} type="button">
              share your feedback
            </button>
          </span>
        </p>
      </div>
      <FeedbackModal apps={shippedApps} open={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
    </section>
  );
}

function SimplePage({ title, description }: { title: string; description: string }) {
  return (
    <section className="simple-page">
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}

function App() {
  return (
    <HashRouter>
      <main className="site-shell">
        <SiteHeader />
        <Routes>
          <Route element={<AboutPage />} path="/" />
          <Route element={<AppsPage />} path="/apps" />
          <Route
            element={
              <SimplePage
                description="A thoughtful guide to Chicago’s Restaurant Week."
                title="Restaurant Week"
              />
            }
            path="/restaurantweek"
          />
          <Route element={<ContactPage />} path="/contact" />
          <Route element={<Navigate replace to="/" />} path="*" />
        </Routes>
        <SiteFooter />
      </main>
    </HashRouter>
  );
}

export default App;
