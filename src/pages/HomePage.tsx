import { CtaBand } from '../components/CtaBand';
import { HeroSection } from '../components/HeroSection';
import { Icon } from '../components/Icons';
import { Link } from '../components/Link';
import { ProcessSection } from '../components/ProcessSection';
import { ResilientFigure } from '../components/ResilientImage';
import {
  HOME_DINING_MOMENTS,
  HOME_FOCUS_AREAS,
  HOME_NICHE_FORMATS,
  HOME_NICHE_GAPS,
  OS_APP_URL,
  OS_HIGHLIGHTS,
  PHOTOS,
} from '../data/dinegrowthData';

export function HomePage() {
  return (
    <>
      <HeroSection />

      <section aria-labelledby="niche-gap-title" className="section">
        <div className="reality-top">
          <div>
            <span className="eyebrow">The restaurant reality</span>
            <h2 id="niche-gap-title">
              Why generic marketing misses the dining room.
            </h2>
            <p className="lead">
              Hospitality runs on peak hours, local trust and repeat regulars.
              Disconnected websites, broken PDFs and slow replies quietly cost
              tables every week.
            </p>
            <div className="pillrow">
              <span className="pill">Mobile menus</span>
              <span className="pill">Direct bookings</span>
              <span className="pill">WhatsApp replies</span>
            </div>
          </div>

          <div className="reality-bento">
            <ResilientFigure
              src={PHOTOS.homeFineDining.src}
              alt={PHOTOS.homeFineDining.alt}
              width={PHOTOS.homeFineDining.width}
              height={PHOTOS.homeFineDining.height}
              figureClassName="stock-photo reality-photo-main"
              mode="stock"
              loading="lazy"
            />
            <ResilientFigure
              src={PHOTOS.homeCafe.src}
              alt={PHOTOS.homeCafe.alt}
              width={PHOTOS.homeCafe.width}
              height={PHOTOS.homeCafe.height}
              figureClassName="stock-photo reality-photo-side"
              mode="stock"
              loading="lazy"
            />
          </div>
        </div>

        <div className="gap-grid">
          {HOME_NICHE_GAPS.map((item, index) => (
            <article key={item.problem} className="gap-card">
              <span className="gap-index">{`0${index + 1}`}</span>
              <p className="gap-problem">{item.problem}</p>
              <p className="gap-solution">{item.solution}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="focus-title" className="section">
        <div className="sectionhead">
          <span className="eyebrow">Where growth starts</span>
          <h2 id="focus-title">One connected guest journey.</h2>
          <p className="lead">
            DineGrowth brings your restaurant&apos;s discovery, bookings and
            follow-up together so more local diners turn into regulars.
          </p>
        </div>

        <div className="home-cards">
          {HOME_FOCUS_AREAS.map((area) => (
            <article key={area.title} className="service home-card">
              <span className="eyebrow">{area.eyebrow}</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <Link className="card-link" to={area.to}>
                {area.ctaLabel} <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="moments-title" className="section">
        <div className="spotlight">
          <div>
            <span className="eyebrow">Built for hospitality</span>
            <h2 id="moments-title">Designed around real dining moments.</h2>
            <p className="lead">
              From a guest searching nearby on their phone to booking a table
              and coming back next month, every step matters.
            </p>
            <ResilientFigure
              src={PHOTOS.homeKitchen.src}
              alt={PHOTOS.homeKitchen.alt}
              width={PHOTOS.homeKitchen.width}
              height={PHOTOS.homeKitchen.height}
              figureClassName="stock-photo spotlight-photo"
              mode="stock"
              loading="lazy"
            />
          </div>

          <div className="moments-grid">
            {HOME_DINING_MOMENTS.map((moment) => (
              <article key={moment.title} className="service moment-card">
                <div className="symbol">
                  <Icon name={moment.icon} />
                </div>
                <h3>{moment.title}</h3>
                <p>{moment.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="formats-title" className="section">
        <div className="spotlight-row reverse">
          <ResilientFigure
            src={PHOTOS.homeInterior.src}
            alt={PHOTOS.homeInterior.alt}
            width={PHOTOS.homeInterior.width}
            height={PHOTOS.homeInterior.height}
            figureClassName="stock-photo row-photo"
            mode="stock"
            loading="lazy"
          />

          <div className="spotlight-copy">
            <span className="eyebrow">Hospitality formats</span>
            <h2 id="formats-title">Tailored to how your kitchen serves.</h2>
            <p className="lead">
              A neighborhood cafe, a dine-in restaurant and a delivery-first
              cloud kitchen each win guests differently.
            </p>
            <div className="format-list">
              {HOME_NICHE_FORMATS.map((item) => (
                <div key={item.format} className="format-item">
                  <div className="format-head">
                    <strong>{item.format}</strong>
                    <span>{item.priority}</span>
                  </div>
                  <p>{item.howWeHelp}</p>
                </div>
              ))}
            </div>
            <div className="section-action">
              <Link className="btn outline" to="/about">
                About DineGrowth <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="os-title" className="section">
        <div className="sectionhead-split">
          <div className="sectionhead">
            <span className="eyebrow">
              <span className="dot" /> Included platform
            </span>
            <h2 id="os-title">Meet DineGrowth OS.</h2>
            <p className="lead">
              Every growth engagement runs on our lightweight restaurant desk —
              uniting your digital menu, direct table bookings, QR studio,
              WhatsApp automations, reviews and +91 guest book in one calm workspace.
            </p>
            <div className="pillrow">
              <span className="pill">Zero commission</span>
              <span className="pill">No POS required</span>
              <span className="pill">Multi-outlet ready</span>
            </div>
          </div>
          <div className="actions">
            <a
              className="btn primary"
              href={OS_APP_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              Open DineGrowth OS <span aria-hidden="true">↗</span>
            </a>
            <Link className="btn outline" to="/plans">
              Compare plans
            </Link>
          </div>
        </div>

        <div className="gap-grid" style={{ marginTop: 32 }}>
          {OS_HIGHLIGHTS.map((item) => (
            <article key={item.title} className="service moment-card">
              <div className="symbol">
                <Icon name={item.icon} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <ProcessSection showMoreLink />

      <CtaBand
        eyebrow="Next step"
        title="Ready to grow your restaurant?"
        description="Compare flexible engagement plans or tell us about your restaurant to get a tailored growth recommendation."
        primaryLabel="Get a growth plan"
        primaryTo="/contact"
        secondaryLabel="View plans"
        secondaryTo="/plans"
      />
    </>
  );
}
