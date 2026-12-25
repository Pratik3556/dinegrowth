import { CHANNELS, PHOTOS } from '../data/dinegrowthData';
import { Icon } from './Icons';
import { Link } from './Link';
import { ResilientFigure } from './ResilientImage';

export function HeroSection() {
  return (
    <>
      <section aria-labelledby="hero-title" className="hero">
        <div>
          <span className="eyebrow">
            <span className="dot" /> Built for restaurants
          </span>
          <h1 id="hero-title">
            Restaurant growth,
            <br />
            simplified.
          </h1>
          <p>
            We help restaurants attract more guests, increase direct bookings
            and build lasting customer relationships.
          </p>
          <div className="actions">
            <Link className="btn primary" to="/contact">
              Get a growth plan <span aria-hidden="true">↗</span>
            </Link>
            <Link className="btn outline" to="/services">
              Our services
            </Link>
          </div>
        </div>

        <div
          aria-label="Restaurant growth solutions"
          className="bento hero-bento"
        >
          <ResilientFigure
            src={PHOTOS.heroMain.src}
            alt={PHOTOS.heroMain.alt}
            width={PHOTOS.heroMain.width}
            height={PHOTOS.heroMain.height}
            figureClassName="tile hero-photo"
            mode="hero"
            fetchPriority="high"
          />

          <div className="tile hero-benefit">
            <span className="hero-kicker">Made for hospitality</span>
            <strong>
              More guests.
              <br />
              More regulars.
            </strong>
            <p>Bookings, marketing &amp; retention.</p>
          </div>

          <ResilientFigure
            src={PHOTOS.heroDetail.src}
            alt={PHOTOS.heroDetail.alt}
            width={PHOTOS.heroDetail.width}
            height={PHOTOS.heroDetail.height}
            figureClassName="tile hero-detail"
            mode="hero"
          />
        </div>
      </section>

      <div aria-label="Growth channels" className="channels">
        {CHANNELS.map((channel) => (
          <span key={channel.label} className="channel">
            <Icon name={channel.icon} />
            {channel.label}
          </span>
        ))}
      </div>
    </>
  );
}
