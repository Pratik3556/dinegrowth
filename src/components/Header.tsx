import { useEffect, useState } from 'react';
import { BRAND_LOGO_SRC, NAV_LINKS, OS_APP_URL } from '../data/dinegrowthData';
import { useRouter } from '../router/RouterContext';
import { Link } from './Link';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { routePath } = useRouter();

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="wrap">
        <nav aria-label="Main navigation" className="nav">
          <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
            <img alt="" src={BRAND_LOGO_SRC} />
            DineGrowth
          </Link>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            className="menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            ☰
          </button>
          <div className={`navlinks${menuOpen ? ' open' : ''}`}>
            {NAV_LINKS.map((link) => {
              const isActive = routePath === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={isActive ? 'active' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={OS_APP_URL}
              rel="noopener noreferrer"
              target="_blank"
              onClick={() => setMenuOpen(false)}
            >
              OS <span aria-hidden="true">↗</span>
            </a>
            <Link
              className="btn primary nav-mobile-cta"
              to="/contact"
              onClick={() => setMenuOpen(false)}
            >
              Get a growth plan <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <Link className="btn primary" to="/contact">
            Get a growth plan <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </header>
    </>
  );
}
