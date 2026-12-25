import { Breadcrumb } from '../components/Breadcrumb';
import { FaqSection } from '../components/FaqSection';
import { PlansSection } from '../components/PlansSection';
import { ResilientFigure } from '../components/ResilientImage';
import { PHOTOS } from '../data/dinegrowthData';

export function PlansPage() {
  return (
    <>
      <div className="page-top">
        <Breadcrumb current="Plans" />
      </div>

      <PlansSection headingAs="h1" />

      <section aria-labelledby="scope-title" className="section">
        <div className="spotlight-row reverse">
          <ResilientFigure
            src={PHOTOS.plansCafe.src}
            alt={PHOTOS.plansCafe.alt}
            width={PHOTOS.plansCafe.width}
            height={PHOTOS.plansCafe.height}
            figureClassName="stock-photo row-photo"
            mode="stock"
            loading="lazy"
          />
          <div className="spotlight-copy">
            <span className="eyebrow">Transparent scope</span>
            <h2 id="scope-title">Quoted around your actual needs.</h2>
            <p className="lead">
              Every restaurant has a different starting point. After a short
              review, we prepare a straightforward quote based on the tools,
              channels and ongoing support you choose.
            </p>
            <ul className="detail-list">
              <li>Clear deliverables agreed before any work starts</li>
              <li>Ad spend remains separate and directly in your accounts</li>
              <li>Options that can expand as your outlets or goals grow</li>
            </ul>
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
