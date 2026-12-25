import { Breadcrumb } from '../components/Breadcrumb';
import { CtaBand } from '../components/CtaBand';
import { Link } from '../components/Link';

export function PrivacyPage() {
  return (
    <>
      <div className="page-top">
        <Breadcrumb current="Privacy" />
      </div>

      <section aria-labelledby="privacy-title" className="section">
        <div className="sectionhead">
          <span className="eyebrow">Privacy policy</span>
          <h1 id="privacy-title">How we handle your enquiry details.</h1>
          <p className="lead">
            DineGrowth respects your privacy and only uses information you
            choose to share to respond to your restaurant enquiry.
          </p>
        </div>

        <div className="policy-grid">
          <article className="gap-card">
            <span className="gap-index">01</span>
            <h2>Information you provide</h2>
            <p className="gap-solution">
              When you submit the enquiry form on our{' '}
              <Link className="inline-link" to="/contact">
                Contact page
              </Link>
              , you may provide your name, restaurant name, email address, phone
              or WhatsApp number, selected plan interest, and project goals.
            </p>
          </article>

          <article className="gap-card">
            <span className="gap-index">02</span>
            <h2>How we use it</h2>
            <p className="gap-solution">
              Your details are used solely to review your restaurant&apos;s
              requirements, prepare a tailored recommendation or quote, and
              follow up regarding your enquiry. We do not sell or rent your
              contact information.
            </p>
          </article>

          <article className="gap-card">
            <span className="gap-index">03</span>
            <h2>Preview mode &amp; retention</h2>
            <p className="gap-solution">
              If no external form endpoint is configured, submitted form data
              stays on your device and is prepared locally as a text download
              without being transmitted to any server.
            </p>
          </article>

          <article className="gap-card">
            <span className="gap-index">04</span>
            <h2>Questions or updates</h2>
            <p className="gap-solution">
              If you would like to update or remove details previously shared
              with us, reach out via our{' '}
              <Link className="inline-link" to="/contact">
                Contact page
              </Link>{' '}
              and we will assist promptly.
            </p>
          </article>
        </div>
      </section>

      <CtaBand
        eyebrow="Get in touch"
        title="Ready to discuss your restaurant?"
        description="Tell us about your current website, marketing or automation goals."
        primaryLabel="Go to contact"
        primaryTo="/contact"
        secondaryLabel="View plans"
        secondaryTo="/plans"
      />
    </>
  );
}
