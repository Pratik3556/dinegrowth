import { type FormEvent, useEffect, useState } from 'react';
import {
  CONTACT_CHECKLIST,
  CONTACT_EXPECTATIONS,
  PHOTOS,
} from '../data/dinegrowthData';
import { useRouter } from '../router/RouterContext';
import { InterestSelect } from './InterestSelect';
import { Link } from './Link';
import { ResilientFigure } from './ResilientImage';

// Public Google Apps Script Web App endpoint (override anytime via VITE_FORM_ENDPOINT).
const DEFAULT_FORM_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbyDxQIo_H0cfabd5ZPpqi_TTIwqIqnJ2cP4CMMzNWRLGAuwYOuNlTS-4B56I_ZkWdPTaQ/exec';
const FORM_ENDPOINT =
  (import.meta.env.VITE_FORM_ENDPOINT ?? '').trim() || DEFAULT_FORM_ENDPOINT;

const VALID_INTERESTS = new Set([
  'Not sure yet',
  'Digital setup',
  'Growth partnership',
  'Automation setup',
]);

interface ContactSectionProps {
  headingAs?: 'h1' | 'h2';
  showExpectations?: boolean;
}

export function ContactSection({
  headingAs = 'h2',
  showExpectations = false,
}: ContactSectionProps) {
  const { search } = useRouter();
  const [name, setName] = useState('');
  const [restaurant, setRestaurant] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Not sure yet');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');
  const [noticeType, setNoticeType] = useState<'success' | 'error'>('success');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(search);
    const planParam = params.get('plan');
    if (planParam && VALID_INTERESTS.has(planParam)) {
      setInterest(planParam);
    }
  }, [search]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = {
      name: name.trim(),
      restaurant: restaurant.trim(),
      email: email.trim(),
      phone: phone.trim(),
      interest,
      message: message.trim(),
      source: window.location.href,
    };

    if (!FORM_ENDPOINT) {
      const text = Object.entries(data)
        .map(([key, value]) => `${key}: ${value}`)
        .join('\n');
      const blob = new Blob([text], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'dinegrowth-enquiry.txt';
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setNoticeType('success');
      setNotice(
        'Your enquiry has been downloaded as a text file. It has not been sent.',
      );
      return;
    }

    setSubmitting(true);
    setNoticeType('success');
    setNotice('Sending enquiry…');

    try {
      const isAppsScript = FORM_ENDPOINT.includes('script.google.com');
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          // Google Apps Script does not answer CORS preflight for application/json;
          // text/plain avoids preflight while delivering JSON body intact.
          'Content-Type': isAppsScript
            ? 'text/plain;charset=utf-8'
            : 'application/json',
        },
        body: JSON.stringify(data),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        message?: string;
      } | null;

      if (!response.ok || (result && result.ok === false)) {
        throw new Error(result?.error || 'Request failed');
      }

      setNoticeType('success');
      setNotice(
        result?.message || 'Thank you. Your enquiry has been received.',
      );
      setName('');
      setRestaurant('');
      setEmail('');
      setPhone('');
      setInterest('Not sure yet');
      setMessage('');
    } catch (err) {
      setNoticeType('error');
      setNotice(
        err instanceof Error && err.message && err.message !== 'Request failed'
          ? err.message
          : 'Unable to send your enquiry. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const Heading = headingAs;

  return (
    <section
      aria-labelledby="contact-title"
      className="section contact"
      id="contact"
    >
      <div>
        <span className="eyebrow">Let&apos;s talk</span>
        <Heading id="contact-title">
          Let&apos;s make your
          <br />
          next move count.
        </Heading>
        <p className="lead">
          Tell us a little about your restaurant and what you&apos;d like to
          improve.
        </p>
        <ResilientFigure
          src={PHOTOS.contactTeam.src}
          alt={PHOTOS.contactTeam.alt}
          width={PHOTOS.contactTeam.width}
          height={PHOTOS.contactTeam.height}
          figureClassName="stock-photo contact-photo"
          mode="stock"
          loading="lazy"
        />
        {showExpectations && (
          <div className="expect-stack">
            <div className="expect-box">
              <span className="eyebrow">What happens next</span>
              <ol className="expect-list">
                {CONTACT_EXPECTATIONS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
            <div className="expect-box alt">
              <span className="eyebrow">Helpful details to include</span>
              <ul className="detail-list">
                {CONTACT_CHECKLIST.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      <form id="enquiry" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Your name *</label>
          <input
            autoComplete="name"
            id="name"
            name="name"
            placeholder="Full name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="restaurant">Restaurant name *</label>
          <input
            autoComplete="organization"
            id="restaurant"
            name="restaurant"
            placeholder="Your restaurant"
            required
            value={restaurant}
            onChange={(e) => setRestaurant(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="email">Email *</label>
          <input
            autoComplete="email"
            id="email"
            name="email"
            placeholder="you@example.com"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="phone">Phone / WhatsApp</label>
          <input
            autoComplete="tel"
            id="phone"
            name="phone"
            placeholder="Phone number"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <InterestSelect value={interest} onChange={setInterest} />

        <div className="field">
          <label htmlFor="message">Tell us about your goals</label>
          <textarea
            id="message"
            name="message"
            placeholder="What would you like to improve?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        <button className="btn primary" disabled={submitting} type="submit">
          {FORM_ENDPOINT ? 'Send enquiry ↗' : 'Prepare enquiry ↗'}
        </button>

        <p className="hint" id="form-hint">
          {FORM_ENDPOINT ? (
            <>
              We will use your details to respond to your enquiry. See our{' '}
              <Link className="inline-link" to="/privacy">
                privacy policy
              </Link>
              .
            </>
          ) : (
            <>
              Preview mode: your enquiry is prepared locally, not sent. Connect
              a CRM or form endpoint before publishing.{' '}
              <Link className="inline-link" to="/privacy">
                Privacy policy
              </Link>
              .
            </>
          )}
        </p>

        <div
          className={`notice${noticeType === 'error' ? ' error' : ''}`}
          hidden={!notice}
          id="notice"
          role="status"
        >
          {notice}
        </div>
      </form>
    </section>
  );
}
