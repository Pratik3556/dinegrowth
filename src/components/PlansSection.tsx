import { PLANS } from '../data/dinegrowthData';
import { Link } from './Link';

interface PlansSectionProps {
  headingAs?: 'h1' | 'h2';
}

export function PlansSection({ headingAs = 'h2' }: PlansSectionProps) {
  const Heading = headingAs;

  return (
    <section aria-labelledby="plans-title" className="section" id="plans">
      <div className="sectionhead">
        <span className="eyebrow">Ways to work together</span>
        <Heading id="plans-title">Choose what fits your restaurant.</Heading>
        <p className="lead">
          Flexible engagement options, with a scope and quote based on your
          needs.
        </p>
      </div>

      <div className="plans">
        {PLANS.map((plan) => (
          <article
            key={plan.title}
            className={`plan${plan.featured ? ' featured' : ''}`}
          >
            <span className="eyebrow">{plan.eyebrow}</span>
            <h3>{plan.title}</h3>
            <p>{plan.description}</p>
            <p className="plan-best">{plan.bestFor}</p>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <Link
              className={`btn ${plan.featured ? 'primary' : 'outline'} planlink`}
              to={`/contact?plan=${encodeURIComponent(plan.title)}`}
            >
              Request a quote
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
