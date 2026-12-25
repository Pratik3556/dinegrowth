import { Breadcrumb } from '../components/Breadcrumb';
import { CtaBand } from '../components/CtaBand';
import { Icon } from '../components/Icons';
import { ResilientFigure } from '../components/ResilientImage';
import { ServicesSection } from '../components/ServicesSection';
import { CHANNELS, OS_APP_URL, PHOTOS, SERVICE_SPOTLIGHTS } from '../data/dinegrowthData';

export function ServicesPage() {
  return (
    <>
      <div className="page-top">
        <Breadcrumb current="Services" />
      </div>

      <ServicesSection headingAs="h1" showDetails />

      <section aria-labelledby="spotlights-title" className="section">
        <div className="sectionhead">
          <span className="eyebrow">In practice</span>
          <h2 id="spotlights-title">How our services work together.</h2>
          <p className="lead">
            A great website, responsive WhatsApp workflows and consistent local
            visibility reinforce one another across every guest visit.
          </p>
        </div>

        <div className="spotlight-stack">
          {SERVICE_SPOTLIGHTS.map((spotlight, index) => {
            const photo = PHOTOS[spotlight.photoKey];
            return (
              <article
                key={spotlight.title}
                className={`spotlight-row${index % 2 === 1 ? ' reverse' : ''}`}
              >
                <ResilientFigure
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  figureClassName="stock-photo row-photo"
                  mode="stock"
                  loading="lazy"
                />
                <div className="spotlight-copy">
                  <span className="eyebrow">{spotlight.eyebrow}</span>
                  <h3>{spotlight.title}</h3>
                  <p>{spotlight.description}</p>
                  <ul className="detail-list">
                    {spotlight.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="channels-heading" className="section">
        <div className="sectionhead">
          <span className="eyebrow">Connected channels</span>
          <h2 id="channels-heading">Every touchpoint aligned.</h2>
          <p className="lead">
            Instead of disconnected tools, we align your website, Google
            visibility, WhatsApp replies, reservations and local campaigns.
          </p>
        </div>

        <div className="channels channels-page">
          {CHANNELS.map((channel) => (
            <span key={channel.label} className="channel">
              <Icon name={channel.icon} />
              {channel.label}
            </span>
          ))}
        </div>
        <div className="expect-box alt" style={{ marginTop: 28 }}>
          <span className="eyebrow">Powered by DineGrowth OS</span>
          <p style={{ margin: '10px 0 14px', color: 'var(--muted)' }}>
            Manage your live menu, print-ready QR studio, direct table bookings,
            single-use vouchers, WhatsApp rules and guest CRM from one desk — with
            zero commission on direct bookings.
          </p>
          <a
            className="btn outline"
            href={OS_APP_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            Explore DineGrowth OS <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <CtaBand
        eyebrow="Ways to start"
        title="See how we put it together."
        description="Learn how our 3-step process works or compare engagement plans tailored to your restaurant."
        primaryLabel="View plans"
        primaryTo="/plans"
        secondaryLabel="How we work"
        secondaryTo="/process"
      />
    </>
  );
}
