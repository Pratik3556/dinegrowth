import { Breadcrumb } from '../components/Breadcrumb';
import { CtaBand } from '../components/CtaBand';
import { ResilientFigure } from '../components/ResilientImage';
import { PHOTOS, PROCESS_PHASES } from '../data/dinegrowthData';

export function ProcessPage() {
  return (
    <>
      <div className="page-top">
        <Breadcrumb current="Process" />
      </div>

      <section aria-labelledby="process-page-title" className="section">
        <div className="about process-hero">
          <div>
            <span className="eyebrow">How we work</span>
            <h1 id="process-page-title">Simple from day one.</h1>
            <p className="lead">
              A clear three-stage process, from understanding your restaurant to
              building your digital systems and improving performance over time.
            </p>
          </div>
          <ResilientFigure
            src={PHOTOS.processPrep.src}
            alt={PHOTOS.processPrep.alt}
            width={PHOTOS.processPrep.width}
            height={PHOTOS.processPrep.height}
            figureClassName="stock-photo process-photo"
            mode="stock"
            fetchPriority="high"
          />
        </div>

        <div className="phase-list">
          {PROCESS_PHASES.map((phase) => (
            <article key={phase.number} className="phase-card">
              <div className="phase-intro">
                <b>{phase.number}</b>
                <h2>{phase.title}</h2>
                <p>{phase.summary}</p>
              </div>
              <div className="phase-body">
                <span className="eyebrow">What happens here</span>
                <ul className="detail-list">
                  {phase.whatWeDo.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="phase-meta">
                  <strong>From your team:</strong> {phase.teamInput}
                </p>
                <p className="phase-outcome">
                  <strong>Outcome:</strong> {phase.youGet}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="after-launch-title" className="section">
        <div className="spotlight-row">
          <ResilientFigure
            src={PHOTOS.processFinish.src}
            alt={PHOTOS.processFinish.alt}
            width={PHOTOS.processFinish.width}
            height={PHOTOS.processFinish.height}
            figureClassName="stock-photo row-photo"
            mode="stock"
            loading="lazy"
          />
          <div className="spotlight-copy">
            <span className="eyebrow">Ongoing rhythm</span>
            <h2 id="after-launch-title">
              Built to keep pace with your dining room.
            </h2>
            <p className="lead">
              Menus change, seasons shift and busy weekends need different
              messaging than quiet weekdays. We keep your digital presence
              moving with your kitchen.
            </p>
            <ul className="detail-list">
              <li>Regular review of enquiries, bookings and direct orders</li>
              <li>Clear adjustments based on what guests actually respond to</li>
              <li>Support without taking your team away from service</li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Choose your scope"
        title="Find the engagement that fits."
        description="Whether you need a foundational website, ongoing customer acquisition or smarter automation, we start with your priorities."
        primaryLabel="View plans"
        primaryTo="/plans"
        secondaryLabel="Get a growth plan"
        secondaryTo="/contact"
      />
    </>
  );
}
