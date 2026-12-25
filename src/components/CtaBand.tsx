import { Link } from './Link';

interface CtaBandProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryTo: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function CtaBand({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryTo,
  secondaryLabel,
  secondaryTo,
}: CtaBandProps) {
  return (
    <section className="section ctaband">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p className="lead">{description}</p>
      </div>
      <div className="actions">
        <Link className="btn primary" to={primaryTo}>
          {primaryLabel} <span aria-hidden="true">↗</span>
        </Link>
        {secondaryLabel && secondaryTo && (
          <Link className="btn outline" to={secondaryTo}>
            {secondaryLabel}
          </Link>
        )}
      </div>
    </section>
  );
}
