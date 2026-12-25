import type { CSSProperties } from 'react';
import { BRAND_LOGO_SRC, FOOTER_LINKS, OS_APP_URL } from '../data/dinegrowthData';
import { useRouter } from '../router/RouterContext';
import { Link } from './Link';

const WORDMARK_LETTERS = Array.from('DineGrowth.');

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { routePath } = useRouter();

  return (
    <footer className="wrap">
      <div className="footer">
        <Link className="brand" to="/">
          <img alt="" src={BRAND_LOGO_SRC} />
          DineGrowth
        </Link>
        <nav aria-label="Footer navigation">
          {FOOTER_LINKS.map((link) => {
            const isActive = routePath === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                aria-current={isActive ? 'page' : undefined}
                className={isActive ? 'active' : undefined}
              >
                {link.label}
              </Link>
            );
          })}
          <a href={OS_APP_URL} rel="noopener noreferrer" target="_blank">
            DineGrowth OS
          </a>
        </nav>
      </div>

      <div aria-label="DineGrowth" className="footword">
        {WORDMARK_LETTERS.map((char, index) => (
          <span
            key={index}
            aria-hidden="true"
            className={char === '.' ? 'period' : undefined}
            style={{ '--letter': index } as CSSProperties}
          >
            {char}
          </span>
        ))}
      </div>

      <div className="copyright">© {currentYear} DineGrowth.</div>
    </footer>
  );
}
