import { PROCESS_STEPS } from '../data/dinegrowthData';
import { Link } from './Link';

interface ProcessSectionProps {
  headingAs?: 'h1' | 'h2';
  showOutcomes?: boolean;
  showMoreLink?: boolean;
}

export function ProcessSection({
  headingAs = 'h2',
  showOutcomes = false,
  showMoreLink = false,
}: ProcessSectionProps) {
  const Heading = headingAs;

  return (
    <section aria-labelledby="process-title" className="section" id="process">
      <div className="sectionhead sectionhead-split">
        <div>
          <span className="eyebrow">How we work</span>
          <Heading id="process-title">Simple from day one.</Heading>
          <p className="lead">
            A clear process, from understanding your restaurant to improving
            your digital performance.
          </p>
        </div>
        {showMoreLink && (
          <Link className="btn outline" to="/process">
            See full process <span aria-hidden="true">↗</span>
          </Link>
        )}
      </div>

      <div className="steps">
        {PROCESS_STEPS.map((step) => (
          <article key={step.number} className="step">
            <b>{step.number}</b>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
            {showOutcomes && (
              <ul className="detail-list">
                {step.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
