import { AboutSection } from '../components/AboutSection';
import { Breadcrumb } from '../components/Breadcrumb';
import { CtaBand } from '../components/CtaBand';
import { ResilientFigure } from '../components/ResilientImage';
import {
  HOSPITALITY_SEGMENTS,
  PHOTOS,
  PRINCIPLES,
} from '../data/dinegrowthData';

export function AboutPage() {
  return (
    <>
      <div className="page-top">
        <Breadcrumb current="About" />
      </div>

      <AboutSection headingAs="h1" />

      <section aria-labelledby="who-we-serve-title" className="section">
        <div className="sectionhead">
          <span className="eyebrow">Who we serve</span>
          <h2 id="who-we-serve-title">Built for every kind of kitchen.</h2>
          <p className="lead">
            Whether you run one dining room or a growing multi-outlet brand, we
            shape your digital systems around how guests actually find and book
            with you.
          </p>
        </div>

        <div className="segment-grid">
          {HOSPITALITY_SEGMENTS.map((segment) => {
            const photo = PHOTOS[segment.photoKey];
            return (
              <article key={segment.title} className="service segment-card">
                <ResilientFigure
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  figureClassName="stock-photo segment-photo"
                  mode="stock"
                  loading="lazy"
                />
                <h3>{segment.title}</h3>
                <p>{segment.description}</p>
                <span className="segment-focus">{segment.focus}</span>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="principles-title" className="section">
        <div className="sectionhead">
          <span className="eyebrow">How we think</span>
          <h2 id="principles-title">Practical by design.</h2>
          <p className="lead">
            Three principles guide every website, campaign and automation flow
            we build.
          </p>
        </div>

        <div className="steps">
          {PRINCIPLES.map((principle, index) => (
            <article key={principle.title} className="step">
              <b>{`0${index + 1}`}</b>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Explore next"
        title="See what we build for restaurants."
        description="Explore our services across websites, performance marketing, WhatsApp automation and guest retention."
        primaryLabel="Our services"
        primaryTo="/services"
        secondaryLabel="Get a growth plan"
        secondaryTo="/contact"
      />
    </>
  );
}
