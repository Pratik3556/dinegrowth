import { PHOTOS, SERVICES } from '../data/dinegrowthData';
import { Icon } from './Icons';
import { Link } from './Link';
import { ResilientFigure } from './ResilientImage';

interface ServicesSectionProps {
  headingAs?: 'h1' | 'h2';
  showDetails?: boolean;
  showMoreLink?: boolean;
}

export function ServicesSection({
  headingAs = 'h2',
  showDetails = false,
  showMoreLink = false,
}: ServicesSectionProps) {
  const Heading = headingAs;

  return (
    <section aria-labelledby="services-title" className="section" id="services">
      <div className="sectionhead sectionhead-split">
        <div>
          <span className="eyebrow">Our services</span>
          <Heading id="services-title">Everything you need to grow.</Heading>
          <p className="lead">
            Practical digital solutions designed around how restaurants actually
            attract, serve and retain guests.
          </p>
        </div>
        {showMoreLink && (
          <Link className="btn outline" to="/services">
            Explore all services <span aria-hidden="true">↗</span>
          </Link>
        )}
      </div>

      <div className="servicegrid">
        {SERVICES.map((service) => (
          <article key={service.title} className="service">
            <div className="symbol">
              <Icon name={service.icon} />
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            {showDetails && (
              <ul className="detail-list">
                {service.details.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </article>
        ))}

        <article className="service call">
          <ResilientFigure
            src={PHOTOS.serviceCall.src}
            alt={PHOTOS.serviceCall.alt}
            width={PHOTOS.serviceCall.width}
            height={PHOTOS.serviceCall.height}
            figureClassName="stock-photo service-photo"
            mode="stock"
            loading="lazy"
          />
          <h3>Not sure where to start?</h3>
          <p>
            Tell us about your restaurant. We&apos;ll identify the right
            opportunities for your business.
          </p>
          <Link className="btn" to="/contact">
            Let&apos;s talk ↗
          </Link>
        </article>
      </div>
    </section>
  );
}
