import { ABOUT_PILLS, PHOTOS } from '../data/dinegrowthData';
import { Link } from './Link';
import { ResilientFigure } from './ResilientImage';

interface AboutSectionProps {
  headingAs?: 'h1' | 'h2';
  showMoreLink?: boolean;
}

export function AboutSection({
  headingAs = 'h2',
  showMoreLink = false,
}: AboutSectionProps) {
  const Heading = headingAs;

  return (
    <section aria-labelledby="about-title" className="section about" id="about">
      <div>
        <span className="eyebrow">About DineGrowth</span>
        <Heading id="about-title">
          Great food deserves
          <br />
          great business.
        </Heading>
        <ResilientFigure
          src={PHOTOS.aboutMain.src}
          alt={PHOTOS.aboutMain.alt}
          width={PHOTOS.aboutMain.width}
          height={PHOTOS.aboutMain.height}
          figureClassName="stock-photo about-photo"
          mode="stock"
          loading="lazy"
        />
      </div>

      <div>
        <p>
          Running a restaurant is already a full-time job. Your digital
          marketing shouldn&apos;t make it harder.
        </p>
        <p>
          DineGrowth brings your online presence, customer journeys and growth
          campaigns together so you can focus on serving great food and creating
          memorable experiences.
        </p>
        <div className="pillrow">
          {ABOUT_PILLS.map((pill) => (
            <span key={pill} className="pill">
              {pill}
            </span>
          ))}
        </div>
        {showMoreLink && (
          <div className="section-action">
            <Link className="btn outline" to="/about">
              More about DineGrowth <span aria-hidden="true">↗</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
