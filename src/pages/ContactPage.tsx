import { Breadcrumb } from '../components/Breadcrumb';
import { ContactSection } from '../components/ContactSection';
import { Link } from '../components/Link';
import { ResilientFigure } from '../components/ResilientImage';
import { PHOTOS, PLANS } from '../data/dinegrowthData';

export function ContactPage() {
  return (
    <>
      <div className="page-top">
        <Breadcrumb current="Contact" />
      </div>

      <ContactSection headingAs="h1" showExpectations />

      <section aria-labelledby="pick-plan-title" className="section">
        <div className="spotlight-row">
          <ResilientFigure
            src={PHOTOS.contactDinner.src}
            alt={PHOTOS.contactDinner.alt}
            width={PHOTOS.contactDinner.width}
            height={PHOTOS.contactDinner.height}
            figureClassName="stock-photo row-photo"
            mode="stock"
            loading="lazy"
          />
          <div className="spotlight-copy">
            <span className="eyebrow">Quick guide</span>
            <h2 id="pick-plan-title">Not sure which option to pick?</h2>
            <p className="lead">
              Select the closest match in the form above or explore each plan in
              detail before reaching out.
            </p>
            <div className="quick-plan-list">
              {PLANS.map((plan) => (
                <Link
                  key={plan.title}
                  className="quick-plan-item"
                  to={`/contact?plan=${encodeURIComponent(plan.title)}#enquiry`}
                >
                  <div>
                    <strong>{plan.title}</strong>
                    <span>{plan.bestFor}</span>
                  </div>
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
